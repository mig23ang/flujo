
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FlujoStateService {
  public estadoFlujo = signal<string>('Inicio');
  private ultimoEstadoValido = signal<string>('Inicio');

  constructor() { }

  actualizarEstado(nuevoEstado: string) {
    this.estadoFlujo.set(nuevoEstado);
    // Guardamos el último estado que no sea de abandono
    if (!nuevoEstado.toLowerCase().includes('abandonado')) {
      this.ultimoEstadoValido.set(nuevoEstado);
    }
  }

  abandonarFlujo() {
    const ultimoEstado = this.ultimoEstadoValido();
    this.estadoFlujo.set(`Abandonado en: ${ultimoEstado}`);
  }

  obtenerEstado() {
    return this.estadoFlujo();
  }
}
