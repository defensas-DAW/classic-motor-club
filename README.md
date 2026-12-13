# Classic Motor Club

Web del I Rally & Concentración Histórica Classic Motor, una jornada de regularidad y exhibición de automóviles clásicos.

- [Repositorio en GitHub](https://github.com/defensas-DAW/classic-motor-club)
- [Despliegue en Vercel](https://classic-motor-club-two.vercel.app/)

## Tecnologías y funcionalidades

La aplicación está hecha con Angular 22 y TypeScript. Usa componentes standalone, `provideRouter` para la navegación y Signals con `computed()` para filtrar el catálogo. La interfaz se adapta a móvil, tableta y escritorio con HTML semántico, SCSS, BEM, Flexbox y CSS Grid.

- Portada con vehículos destacados y un mapa del punto de encuentro.
- Catálogo con datos de un JSON local, filtros por marca o modelo y por categoría, y fichas con datos técnicos e historial.
- Programa del rally con horarios y un mapa del recorrido.
- Formulario de inscripción con validación y fotografía opcional. Los datos y las fotos se guardan en el navegador mediante `localStorage`.
- Guía de estilo en `/guia-estilo` con los colores, la tipografía, los espaciados y ejemplos de botones y componentes.

## Instalación y ejecución local

Usa Git, Node.js 24 (a partir de la versión 24.15) y npm.

```bash
git clone https://github.com/defensas-DAW/classic-motor-club.git
cd classic-motor-club
npm ci
npm start
```

Abre [http://localhost:4200/](http://localhost:4200/) en el navegador.

## Uso de herramientas de apoyo e inteligencia artificial

Usé ChatGPT (GPT 6.2) en modo conversacional para consultar dudas sobre Angular y la arquitectura del proyecto.

Usé Codex para comprobar el funcionamiento y revisar el cumplimiento de la rúbrica. La revisión incluyó la compilación, la navegación, los filtros del catálogo, la persistencia de inscripciones con fotografía y la visualización a 375, 768 y 1440 px. Codex también ayudó con las correcciones de navegación, estilos y accesibilidad detectadas en la revisión.



El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría.
