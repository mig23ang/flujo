
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FlujoStateService {
  public estadoFlujo = signal<string>('Inicio');
  private ultimoEstadoValido = signal<string>('Inicio');
  private channel = new BroadcastChannel('flujo_channel');

  constructor() { 
    // Escucha eventos desde otras pestañas/ventanas
    this.channel.onmessage = (event) => {
      if (event.data.type === 'ESTADO_UPDATE') {
        const nuevoEstado = event.data.estado;
        this.estadoFlujo.set(nuevoEstado);
        if (!nuevoEstado.toLowerCase().includes('abandonado')) {
          this.ultimoEstadoValido.set(nuevoEstado);
        }
      }
    };
  }

  actualizarEstado(nuevoEstado: string, emit: boolean = true) {
    this.estadoFlujo.set(nuevoEstado);
    // Guardamos el último estado que no sea de abandono
    if (!nuevoEstado.toLowerCase().includes('abandonado')) {
      this.ultimoEstadoValido.set(nuevoEstado);
    }
    
    // Avisar a otras ventanas
    if (emit) {
      this.channel.postMessage({ type: 'ESTADO_UPDATE', estado: nuevoEstado });
    }
  }

  abandonarFlujo() {
    const ultimoEstado = this.ultimoEstadoValido();
    const estadoAbandonado = `Abandonado en: ${ultimoEstado}`;
    // Usamos actualizarEstado para que se emita por el BroadcastChannel y todos lo sepan
    this.actualizarEstado(estadoAbandonado);
  }

  obtenerEstado() {
    return this.estadoFlujo();
  }
}
