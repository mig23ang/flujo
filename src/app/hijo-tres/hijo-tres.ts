import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';

/**
 * Última faz del paso atómico.
 * Tiene la responsabilidad de enviar el estado terminal de éxito al Componente Padre 
 * y autodestruir su ventana tras concluir.
 */
@Component({
  selector: 'app-hijo-tres',
  standalone: true,
  imports: [],
  templateUrl: './hijo-tres.html',
  styleUrls: ['./hijo-tres.css']
})
export class HijoTresComponent {

  /** Evita que la función de cierre global asuma un error si ha terminado correctamente. */
  private isNavigating = false;

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  /**
   * Registra y previene el descarte involuntario.
   */
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.isNavigating) {
      this.flujoState.actualizarEstado('Usuario cerró ventana en: Hijo 3');
    }
  }

  /**
   * Indica que todo el proceso ha finalizado con éxito, emite un mensaje
   * de cierre con saldo a favor global y cierra la ventana que tiene la SPA atrapada.
   */
  finalizar() {
    this.isNavigating = true;
    this.flujoState.actualizarEstado('Flujo completado');
    window.close();
  }

  /**
   * Finaliza la operación de urgencia si se presiona.
   */
  cancelar() {
    this.isNavigating = true;
    this.flujoState.abandonarFlujo();
    window.close();
  }
}
