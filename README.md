# Flujo de Energía con Ventanas Múltiples (Angular Signals + BroadcastChannel)

Este proyecto es una aplicación Angular **Single Page Application (SPA)** de arquitectura avanzada que implementa un flujo multi-paso distribuido a través de múltiples ventanas del navegador. Fue diseñado para resolver escenarios corporativos de alta complejidad donde los usuarios son redirigidos a pasarelas de autorización (FUA) o pasos documentales que requieren aislamiento por pestañas.

## 🚀 Arquitectura y Tecnologías
- **Framework:** Angular 18+ (Standalone Components)
- **Gestión de Estado Centralizada:** Angular **Signals** (`WritableSignal`).
- **Sincronización Multi-Ventana:** API nativa del navegador **`BroadcastChannel`**. Permite que un componente en una pestaña reaccione en instantes de milisegundos a los eventos que despacha otro componente alojado en una pestaña distinta.
- **Rastreo de Abandono (Telemetry):** Usando directivas `@HostListener('window:beforeunload')` y escuchando el ciclo de vida del *Angular Router* para detectar si el usuario se dio por vencido y abandonó el flujo en cualquier punto.
- **Comunicación Padre e Hijo Nativa:** Uso de la API BOM `window.opener` para inyectar querystrings desde Pop-Ups autorizadores.

## 📂 Estructura del Aplicativo 

*   `flujo-padre/`: Actúa como una torreta de control y monitor asíncrono. No renderiza pasos, los orquesta. Recibe señales y comandos de sus componentes 'hijo' para mostrar en pantalla un reporte en tiempo real.
*   `fua/`: Simulador de autorización ("Formulario Único de Actualización"). Opera como ventana emergente (*Popup* `500x500`).
*   `hijo-uno/`, `hijo-dos/`, `hijo-tres/`: Fases atómicas de información enlazadas por botones `Siguiente`, operadas en pestañas independientes `_blank`.
*   `services/flujo-state.service.ts`: El corazón del sistema. Interconecta componentes mediante un canal de emisión (`flujo_channel`).

## ⚙️ ¿Cómo ejecutarlo?

1. Instalar dependencias mediante NPM:
   ```bash
   npm install
   ```
2. Iniciar el servidor local de Angular:
   ```bash
   ng serve
   ```
3. Visitar en el navegador web: `http://localhost:4200/flujo`.
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
