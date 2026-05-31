import { Component } from '@angular/core';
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

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  finalizar() {
    this.flujoState.actualizarEstado('Flujo completado');
    this.router.navigate(['/']);
  }

  cancelar() {
    this.flujoState.actualizarEstado('Flujo abandonado');
    this.router.navigate(['/']);
  }
}
