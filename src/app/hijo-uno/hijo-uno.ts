import { Component } from '@angular/core';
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

  constructor(private router: Router, private flujoState: FlujoStateService) { }

  siguiente() {
    this.flujoState.actualizarEstado('Hijo 2');
    this.router.navigate(['/flujo/hijo-dos']);
  }

  cancelar() {
    this.flujoState.actualizarEstado('Flujo abandonado');
    this.router.navigate(['/']);
  }
}
