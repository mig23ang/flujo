import { Component, OnDestroy, OnInit, WritableSignal, HostListener } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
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

  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    this.flujoState.actualizarEstado('Usuario cerró ventana');
  }

  constructor(
    private router: Router, 
    private route: ActivatedRoute, 
    public flujoState: FlujoStateService
  ) {
    this.estadoBoton = this.flujoState.estadoFlujo;
  }

  ngOnInit(): void {
    // Escuchar si la URL trae parámetros, como ?code=123 o ?error=fua_abandonada
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      const error = params['error'];

      if (code) {
        // Encontramos el parámetro, actualizamos el estado
        this.flujoState.actualizarEstado(`Flujo iniciado desde app FUA (Código: ${code})`);
        
        // Limpiamos el parámetro de la URL
        this.router.navigate([], {
          queryParams: { 'code': null },
          queryParamsHandling: 'merge'
        });

        // Abrimos la ventana del hijo 1 inmediatamente
        window.open('/hijo-uno', '_blank');
      } else if (error === 'fua_abandonada') {
        // Detectamos que la FUA se cerró violentamente
        this.flujoState.actualizarEstado('Usuario cerró ventana externa (FUA) sin completar');
        
        // Limpiamos el parámetro
        this.router.navigate([], {
          queryParams: { 'error': null },
          queryParamsHandling: 'merge'
        });
      }
    });
  }

  ngOnDestroy(): void {
  }

  // Abre la ventana externa FUA
  abrirFua() {
    window.open('/fua', 'VentanaFua', 'width=500,height=500');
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
