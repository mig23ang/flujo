import { Component, OnDestroy, OnInit, WritableSignal, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-flujo-padre',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flujo-padre.html',
  styleUrls: ['./flujo-padre.css']
})
export class FlujoPadreComponent implements OnInit, OnDestroy {
  estadoBoton: WritableSignal<string>;

  // Escucha cuando el usuario intenta cerrar la ventana, pestaña o recargar la página.
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    this.flujoState.actualizarEstado('Usuario cerró ventana');
  }

  constructor(private router: Router, public flujoState: FlujoStateService) {
    this.estadoBoton = this.flujoState.estadoFlujo;
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
  }

  siguiente() {
    this.flujoState.actualizarEstado('En Componente Hijo 1');
    // En lugar de redirigir aquí, abrimos una nueva pestaña
    window.open('/hijo-uno', '_blank');
  }

  cancelar() {
    this.flujoState.abandonarFlujo();
  }
}
