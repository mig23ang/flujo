import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';

@Component({
  selector: 'app-hijo-uno',
  standalone: true,
  imports: [],
  templateUrl: './hijo-uno.html',
  styleUrls: ['./hijo-uno.css']
})
export class HijoUnoComponent {

  private isNavigating = false;

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  // Detecta si cierran exactamente esta pestaña de repente
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.isNavigating) {
      this.flujoState.actualizarEstado('Usuario cerró ventana en: Hijo 1');
    }
  }

  siguiente() {
    this.isNavigating = true;
    this.flujoState.actualizarEstado('En Componente Hijo 2');
    this.router.navigate(['/hijo-dos']);
  }

  cancelar() {
    this.isNavigating = true;
    this.flujoState.abandonarFlujo();
    window.close(); // Cierra la pestaña hija autómaticamente
  }
}
