import { Component, OnDestroy, OnInit, WritableSignal } from '@angular/core';
import { Router, NavigationStart, RouterOutlet } from '@angular/router';
import { FlujoStateService } from '../services/flujo-state.service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-flujo-padre',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './flujo-padre.html',
  styleUrls: ['./flujo-padre.css']
})
export class FlujoPadreComponent implements OnInit, OnDestroy {
  estadoBoton: WritableSignal<string>;
  private routerSubscription: Subscription;

  constructor(private router: Router, public flujoState: FlujoStateService) {
    this.estadoBoton = this.flujoState.estadoFlujo;

    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationStart)
    ).subscribe((event: any) => {
      if (!event.url.startsWith('/flujo')) {
        this.flujoState.actualizarEstado('Flujo abandonado');
      }
    });
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  siguiente() {
    this.flujoState.actualizarEstado('En Componente Hijo 1');
    this.router.navigate(['/flujo/hijo-uno']);
  }

  cancelar() {
    this.flujoState.actualizarEstado('Flujo abandonado');
    this.router.navigate(['/']);
  }
}
