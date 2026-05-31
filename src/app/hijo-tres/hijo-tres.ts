import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';

@Component({
  selector: 'app-hijo-tres',
  standalone: true,
  imports: [],
  templateUrl: './hijo-tres.html',
  styleUrls: ['./hijo-tres.css']
})
export class HijoTresComponent {

  private isNavigating = false;

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.isNavigating) {
      this.flujoState.actualizarEstado('Usuario cerró ventana en: Hijo 3');
    }
  }

  finalizar() {
    this.isNavigating = true;
    this.flujoState.actualizarEstado('Flujo completado');
    window.close();
  }

  cancelar() {
    this.isNavigating = true;
    this.flujoState.abandonarFlujo();
    window.close();
  }
}
