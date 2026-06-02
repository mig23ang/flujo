import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';

/**
 * Componente intermedio del flujo.
 * Continúa dentro del mismo dominio y pestaña en el que lo dejó su antecesor (Hijo Uno).
 */
@Component({
  selector: 'app-hijo-dos',
  standalone: true,
  imports: [],
  templateUrl: './hijo-dos.html',
  styleUrls: ['./hijo-dos.css']
})
export class HijoDosComponent {

  /** 
   * Previene falsos positivos al cerrar el navegador: si es verdadero, 
   * el componente cerrará sin reportar un abandono; si es falso, repotará 
   * un encierre violento por parte del usuario.
   */
  private isNavigating = false;

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  /**
   * Monitor del DOM que intercepta al intento de cierre del navegador en esta pantalla.
   * @param event DOM Unload Window
   */
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.isNavigating) {
      this.flujoState.actualizarEstado('Usuario cerró ventana en: Hijo 2');
    }
  }

  /**
   * Pasa del paso 2 al paso 3.
   */
  siguiente() {
    this.isNavigating = true;
    this.flujoState.actualizarEstado('En Componente Hijo 3');
    this.router.navigate(['/hijo-tres']);
  }

  /**
   * Ordena a todo el entorno darse por anulado, avisa a la matriz, y fuerza 
   * el cierre de la pestaña perimetral.
   */
  cancelar() {
    this.isNavigating = true;
    this.flujoState.abandonarFlujo();
    window.close();
  }
}
