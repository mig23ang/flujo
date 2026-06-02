import { Component, OnDestroy, OnInit, WritableSignal, HostListener } from '@angular/core';
import { Router, ActivatedRoute, NavigationStart } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-flujo-padre',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flujo-padre.html',
  styleUrls: ['./flujo-padre.css']
})
export class FlujoPadreComponent implements OnInit, OnDestroy {
  // Señal reactiva que contiene el estado global actual del flujo.
  estadoBoton: WritableSignal<string>;
  
  // Suscripción a los eventos del enrutador, necesaria para limpiar la memoria al destruir el componente.
  private routerSubscription!: Subscription;

  /**
   * Listener que vigila si el usuario intenta cerrar toda la pestaña o ventana del navegador.
   * Si detecta que la pestaña se va a cerrar (click en la "X"), registra en el estado global 
   * que el canal ha sido abandonado violentamente.
   * @param event Evento del DOM que dispara el navegador justo antes de cerrar.
   */
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    this.flujoState.actualizarEstado('Usuario cerró ventana');
  }

  /**
   * Constructor del componente orquestador.
   * Configura la escucha del Router de Angular para detectar si el usuario navega a 
   * otra sección de la SPA (Single Page Application) sin cerrar la pestaña y fuera del flujo.
   */
  constructor(
    private router: Router, 
    private route: ActivatedRoute, 
    public flujoState: FlujoStateService
  ) {
    this.estadoBoton = this.flujoState.estadoFlujo;

    // Escuchamos los eventos de cambio de ruta (Navegación interna de Angular)
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationStart)
    ).subscribe((event: any) => {
      // Configuramos las rutas válidas que pertenecen a nuestro flujo
      const rutasValidas = ['/flujo', '/fua', '/hijo-uno', '/hijo-dos', '/hijo-tres'];
      
      // Si a donde intenta ir NO es una de nuestras rutas (por ej: '/home' o 'contacto')
      // Esto significa que el usuario pulsó un botón del menú de navegación para salir de la pantalla activa.
      const estaEnElFlujo = rutasValidas.some(ruta => event.url.startsWith(ruta));
      
      if (!estaEnElFlujo) {
        this.flujoState.abandonarFlujo();
      }
    });
  }

  /**
   * Se ejecuta al inicializar el componente.
   * Escucha constantemente los cambios en la Query String de la URL.
   * Esto es útil porque la ventana Pop-up del simulador (FUA) enviará información 
   * a este padre inyectando parámetros al final de la URL en la ventana principal.
   * @example http://localhost:4200/flujo?code=12345
   */
  ngOnInit(): void {
    // Escuchar si la URL trae parámetros, como ?code=123 o ?error=fua_abandonada
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      const error = params['error'];

      if (code) {
        // Encontramos el parámetro, actualizamos el estado confirmando autenticación simulada
        this.flujoState.actualizarEstado(`Flujo iniciado desde app FUA (Código: ${code})`);
        
        // Limpiamos el parámetro de la URL impidiendo que al presionar F5 (recargar) se vuelva a validar 
        this.router.navigate([], {
          queryParams: { 'code': null },
          queryParamsHandling: 'merge'
        });

        // Abrimos la ventana del hijo 1 inmediatamente en una pestaña nueva
        window.open('/hijo-uno', '_blank');
      } else if (error === 'fua_abandonada') {
        // Detectamos que la FUA se cerró violentamente
        this.flujoState.actualizarEstado('Usuario cerró ventana externa (FUA) sin completar');
        
        // Limpiamos el parámetro al igual que en el caso anterior
        this.router.navigate([], {
          queryParams: { 'error': null },
          queryParamsHandling: 'merge'
        });
      }
    });
  }

  /**
   * Se ejecuta justo antes de que Angular destruya el componente.
   * Es vital cancelar las suscripciones para evitar que Angular siga escuchando ruteos de un componente muerto.
   */
  ngOnDestroy(): void {
    // Destruimos la suscripción para que no consuma memoria al matar componente
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  /**
   * Abre la ventana externa simulando un flujo "FUA".
   * A diferencia de window.open normal para pestañas, al mandarle "width=500,height=500" 
   * instruímos al navegador a abrirlo como un Popup clásico.
   * @example
   * window.open('https://api.verificacion.com/auth', 'AuthPopup', 'width=500,height=500');
   */
  abrirFua() {
    window.open('/fua', 'VentanaFua', 'width=500,height=500');
  }

  /**
   * Avanza manualmente al primer hijo sin requerir validación FUA.
   * Lo abre de manera independiente en una nueva pestaña (no popup).
   */
  siguiente() {
    this.flujoState.actualizarEstado('En Componente Hijo 1');
    // En lugar de redirigir aquí, abrimos una nueva pestaña
    window.open('/hijo-uno', '_blank');
  }

  /**
   * Invoca al servicio state para resetear el estado y dar por muerto/cancelado el proceso con intención global.
   */
  cancelar() {
    this.flujoState.abandonarFlujo();
  }
}
