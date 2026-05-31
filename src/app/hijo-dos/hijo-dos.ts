import { Component } from '@angular/core';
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

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  siguiente() {
    this.flujoState.actualizarEstado('En Componente Hijo 3');
    this.router.navigate(['/flujo/hijo-tres']);
  }

  cancelar() {
    this.flujoState.actualizarEstado('Flujo abandonado');
    this.router.navigate(['/']);
  }
}
