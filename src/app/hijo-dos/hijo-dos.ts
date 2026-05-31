import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';

@Component({
  selector: 'app-hijo-dos',
  standalone: true,
  imports: [],
  templateUrl: './hijo-dos.html',
  styleUrls: ['./hijo-dos.css']
})
export class HijoDosComponent {

  private isNavigating = false;

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.isNavigating) {
      this.flujoState.actualizarEstado('Usuario cerró ventana en: Hijo 2');
    }
  }

  siguiente() {
    this.isNavigating = true;
    this.flujoState.actualizarEstado('En Componente Hijo 3');
    this.router.navigate(['/hijo-tres']);
  }

  cancelar() {
    this.isNavigating = true;
    this.flujoState.abandonarFlujo();
    window.close();
  }
}
