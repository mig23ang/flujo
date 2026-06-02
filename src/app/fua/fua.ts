import { Component, OnInit, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

/**
 * Simulador de App Externa de Validación (FUA - Formulario Único de Actualización).
 * Se diseña para ser abierto obligatoriamente como un BOM Popup Window `(window.open)`.
 */
@Component({
  selector: 'app-fua',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './fua.html',
  styleUrls: ['./fua.css']
})
export class FuaComponent implements OnInit {
  /** Valor recogido por el input para mandarlo "de vuelta" simulando un token seguro */
  codigo: string = '';
  
  /** Variable para saber si la ventana se cerró por éxito o por abandono */
  private cerradoConExito: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router) { }

  /**
   * Detecta si el usuario presiona la X de la ventana emergente de validación.
   * Si no ha presionado Enviar el Código a nivel intencional, se considera un abandono global.
   * Al ser una ventana "Popup", no puede afectar el `BroadcastChannel` fácil debido
   * al contexto nativo. Recurre a inyectar en la URL de su PADRE un parámetro de error
   * manipulando `window.opener.location.href`.
   * @param event DOM Unload Event
   */
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.cerradoConExito && window.opener) {
      window.opener.location.href = '/flujo?error=fua_abandonada';
    }
  }

  /**
   * Configura la escucha para re-aprovechar su propio enrutamiento interno
   * a la hora de procesar el código introducido.
   */
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      // Si la URL recibe un codigo parametrizado
      if (code) {
        this.cerradoConExito = true; // Marcamos como éxito para que el beforeunload calle su validación roja
        if (window.opener) {
          // Cambia la ruta URL de la ventana madre pasándole lo digitado
          window.opener.location.href = '/flujo?code=' + code;
        }
        // Destruye el popup
        window.close();
      }
    });
  }

  /**
   * Metodo gatillado por el click de form para re-invocar la propia ruta, inyectando
   * el parámetro capturado bajo el capó.
   */
  enviarCodigo() {
    if (this.codigo) {
      this.router.navigate(['/fua'], { queryParams: { code: this.codigo } });
    }
  }
}
