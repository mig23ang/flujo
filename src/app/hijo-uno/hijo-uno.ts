import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';

/**
 * Componente que representa el primer paso del flujo de información.
 * En la arquitectura del aplicativo, se abrirá y existirá en su propia pestaña del navegador.
 */
@Component({
  selector: 'app-hijo-uno',
  standalone: true,
  imports: [],
  templateUrl: './hijo-uno.html',
  styleUrls: ['./hijo-uno.css']
})
export class HijoUnoComponent {

  /** 
   * Bandera semáforo ('flag') interna.
   * Angular no diferencia de fábrica entre cerrar intencionalmente la ventana y 
   * navegar vía enrutamiento a otra sección. Con esta variable le indicamos a nuestro
   * código en qué modo anda el componente para evitar que emita "abandono" cada que se redirija internamente.
   */
  private isNavigating = false;

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  /**
   * Listener que vigila el ciclo de vida final del propio navegador.
   * Si el usuario se desespera y cierra esta pestaña ("X"), y NO estamos 
   * transaccionando una redirección autorizada internamente, entonces dispara el abandono.
   * @param event DOM Unload o BeforeUnload event.
   */
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.isNavigating) {
      this.flujoState.actualizarEstado('Usuario cerró ventana en: Hijo 1');
    }
  }

  /**
   * Avanza al siguiente paso del proceso.
   * Apaga la vigilancia contra abandonos para permitir que la lógica enrute internamente
   * e indica al Estado central el destino para actualizar el Monitor.
   */
  siguiente() {
    this.isNavigating = true;
    this.flujoState.actualizarEstado('En Componente Hijo 2');
    this.router.navigate(['/hijo-dos']);
  }

  /**
   * Permite abortar manualmente el formulario.
   * Emite el abandono al servicio local de ventanas y procede a aniquilar 
   * esta pestaña vía `window.close()`.
   */
  cancelar() {
    this.isNavigating = true;
    this.flujoState.abandonarFlujo();
    window.close(); // Cierra la pestaña hija autómaticamente
  }
}
