import { Component, OnInit, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fua',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './fua.html',
  styleUrls: ['./fua.css']
})
export class FuaComponent implements OnInit {
  codigo: string = '';
  // Variable para saber si la ventana se cerró por éxito o por abandono
  private cerradoConExito: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router) { }

  // Detecta si el usuario cierra la ventanita FUA en la 'X'
  @HostListener('window:beforeunload', ['$event'])
  onWindowClose(event: any): void {
    if (!this.cerradoConExito && window.opener) {
      // Mandamos un mensaje directo a la ventana padre vía BroadcastChannel 
      // (ya que no podemos cambiar su URL si no sabemos el código)
      // Alternativamente, puedes usar el mismo truco de cambiar la URL del padre
      // con un parámetro de error, ej: /flujo?error=fua_abandonada
      window.opener.location.href = '/flujo?error=fua_abandonada';
    }
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      if (code) {
        this.cerradoConExito = true; // Marcamos como éxito para que el beforeunload no chille
        if (window.opener) {
          window.opener.location.href = '/flujo?code=' + code;
        }
        window.close();
      }
    });
  }

  enviarCodigo() {
    if (this.codigo) {
      this.router.navigate(['/fua'], { queryParams: { code: this.codigo } });
    }
  }
}
