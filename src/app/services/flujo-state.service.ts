
import { Injectable, signal } from '@angular/core';

/**
 * Servicio Inyectable de Estado del Flujo.
 * Provee un mecanismo reactivo (Signals) y distribuido (BroadcastChannel) para sincronizar
 * datos a lo largo y ancho de múltiples ventanas de navegador aisladas entre sí.
 */
@Injectable({
  providedIn: 'root'
})
export class FlujoStateService {
  /** 
   * Señal reactiva central que almacena el estado de navegación actual de todos los componentes. 
   * Los componentes pueden reaccionar automáticamente a los cambios de su valor.
   */
  public estadoFlujo = signal<string>('Inicio');

  /** 
   * Almacén auxiliar interno para el último paso o punto de control exitoso del usuario. 
   * Así, si abandona o cierra la ventana, podemos recordar en qué paso exacto se quedó y 
   * enviarlo al registro de telemetría o backend. 
   */
  private ultimoEstadoValido = signal<string>('Inicio');

  /** 
   * Canal de Comunicación Distribuido (API nativa BroadcastChannel).
   * Permite enviar datos a TODO el navegador local que comparta el mismo origen (dominio).
   * Así sincroniza la SPA sin importar en cuántas pestañas se divida el proceso.
   */
  private channel = new BroadcastChannel('flujo_channel');

  /**
   * Constructor del Servicio.
   * Inicializa el 'listener' del BroadcastChannel para reaccionar asíncronamente
   * a todos los mensajes disparados por los componentes hijos en otras pestañas.
   */
  constructor() { 
    // Escucha eventos desde otras pestañas/ventanas
    this.channel.onmessage = (event) => {
      if (event.data.type === 'ESTADO_UPDATE') {
        const nuevoEstado = event.data.estado;
        this.estadoFlujo.set(nuevoEstado);
        
        // Protegemos nuestro 'checkpoint' si el mensaje entrante no es un evento destructivo/abandono.
        if (!nuevoEstado.toLowerCase().includes('abandonado')) {
          this.ultimoEstadoValido.set(nuevoEstado);
        }
      }
    };
  }

  /**
   * Dispara una actualización reactiva del estado actual y avisa a todas las pestañas 
   * oyentes conectadas a este dominio.
   * @param nuevoEstado El texto/estado descriptivo actual. Ejemplo: "En Componente Hijo 1".
   * @param emit Booleano; dicta si el cambio debe propagarse a través del BroadcastChannel 
   * para informar al resto del navegador o mantenerse local, por defecto `true`.
   */
  actualizarEstado(nuevoEstado: string, emit: boolean = true) {
    this.estadoFlujo.set(nuevoEstado);
    
    // Guardamos el último estado que no sea de abandono
    if (!nuevoEstado.toLowerCase().includes('abandonado')) {
      this.ultimoEstadoValido.set(nuevoEstado);
    }
    
    // Avisar a otras ventanas mediante PostMessage
    if (emit) {
      this.channel.postMessage({ type: 'ESTADO_UPDATE', estado: nuevoEstado });
    }
  }

  /**
   * Aborta forzadamente el flujo en todo el ecosistema de pestañas que escuchan.
   * Calcula en base al punto de control cuál fue el último punto tocado, y propaga 
   * globalmente el evento de término de sesión fallida.
   */
  abandonarFlujo() {
    const ultimoEstado = this.ultimoEstadoValido();
    const estadoAbandonado = `Abandonado en: ${ultimoEstado}`;
    
    // Usamos actualizarEstado para que se emita por el BroadcastChannel y todos lo reciban
    this.actualizarEstado(estadoAbandonado);
  }

  /**
   * Retorna imperativamente el valor string que la Signal retiene en memoria.
   * Útil para procesos fuera del ciclo de cambio de estado.
   * @returns El estado guardado.
   */
  obtenerEstado() {
    return this.estadoFlujo();
  }
}
