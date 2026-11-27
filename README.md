# Mapa Listado VCA

Buscador interactivo de la **Red de Médicos Veterinarios en Argentina** para **Veterinarios Cannábicos Argentinos (VCA)**.

## Características

- **Mapa interactivo de Argentina (SVG):** navegación en dos niveles (vista país por provincias y zoom por provincia hacia sus localidades) sin librerías externas de mapas.
- **Buscador y filtros:** filtrado de profesionales por búsqueda, provincia, localidad, especialidad y modalidad.
- **Ficha de profesionales:** modal accesible (`<dialog>` nativo) con matrícula provincial, especialidad, modalidad de atención y acceso directo por WhatsApp y correo electrónico.

## Stack

- [Astro](https://astro.build/) 7
- [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`)
- TypeScript

## Requisitos

- Node.js `>= 22.23.4`

## Estructura del proyecto

```text
/
├── public/                     # Activos públicos (favicon e imagotipos VCA)
├── src/
│   ├── assets/                 # Mapa SVG base de Argentina
│   ├── components/
│   │   ├── FiltroVeterinarios.astro
│   │   ├── MapaArgentina.astro
│   │   └── ModalLocalidad.astro
│   ├── data/
│   │   └── veterinarios.json   # Listado tipado de provincias, localidades y veterinarios
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css          # Tokens del Design System (Tailwind v4)
├── astro.config.mjs
└── package.json
```

## Comandos

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (http://localhost:4321)
npm run dev

# Generar build estático en ./dist
npm run build

# Previsualizar el build local
npm run preview
```
