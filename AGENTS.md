# AGENTS.md — Mapa Listado VCA

Guía maestra de arquitectura, flujo de usuario, modelo de datos, Design System y estándares de plataforma web para **Mapa Listado VCA** (buscador interactivo de Médicos Veterinarios en Argentina).

---

## 1. Visión y Flujo de Usuario (Mobile-First)

El objetivo principal es que cualquier tutor reciba el link en su teléfono, cargue instantáneamente el mapa de Argentina y encuentre médicos veterinarios cerca de su zona en pocos toques:

1. **Nivel 1 — Vista País (Argentina Completa):**
   - Se renderiza el mapa SVG de Argentina (`simplemaps.com/resources/svg-ar`, `viewBox="0 0 1000 1000"`) dividido por provincias mediante elementos `<path id="AR-..." name="...">`.
   - **Provincias con veterinarios (`count > 0`):** Muestran un `<circle>` centrado con la cantidad total de veterinarios en la provincia. Tanto el `<path>` de la provincia como su `<circle>` son interactivos (clic/tap o teclado).
   - **Provincias sin veterinarios (`count === 0`):** Se muestran atenuadas (`fill-surface-muted`), sin círculo contador y sin acción de zoom (`aria-disabled="true"` o no interactivas).

2. **Nivel 2 — Vista Provincia (Zoom In por `viewBox`):**
   - Al seleccionar una provincia activa, el `<svg>` interpola suavemente su atributo `viewBox` hacia el `boundingBox` (`getBBox()`) de esa provincia con un margen de aire (sin librerías externas de mapas).
   - Se ocultan los círculos contadores provinciales y se muestran los `<circle>` correspondientes a cada **localidad** con veterinarios dentro de esa provincia.
   - Aparece un control flotante visible y accesible: **"← Volver al país"**, que restaura el `viewBox="0 0 1000 1000"`.

3. **Nivel 3 — Modal de Localidad (`<dialog>` nativo):**
   - Al tocar el `<circle>` de una localidad, se abre un **modal centrado superpuesto sobre el mapa** (tanto en móvil como en escritorio) usando el elemento nativo `<dialog closedby="any">` e invocado mediante `.showModal()`.
   - El modal lista las tarjetas/fichas de todos los veterinarios de esa localidad.

4. **Preparación para Filtros Futuros:**
   - Toda la información se alimenta desde una fuente estática tipada (`src/data/veterinarios.json`) con campos normalizados (`provinciaId`, `provinciaNombre`, `localidad`, `especialidad`, `modalidad`) para permitir incorporar en el futuro inputs de búsqueda y filtrado rápido sin reestructurar datos.

---

## 2. Modelo de Datos y Ficha de Veterinario

### Datos Obligatorios por Veterinario
Cada ficha dentro del modal de localidad debe presentar exactamente:
- **Nombre y Título:** Prefijo fijo `M.V.` + Nombre completo (ej. `M.V. Juan Pérez`).
- **Matrícula Provincial:** Mostrada con tipografía monoespaciada (`font-mono`, ej. `M.P. 12345`).
- **Especialidad:** Especialidad clínica o área de atención.
- **Localidad:** Ciudad / localidad donde atiende.
- **Modalidad:** `Presencial`, `Virtual` o `Presencial y Virtual`.
- **Acciones de Contacto:**
  - Botón de **WhatsApp** (`https://wa.me/<numero>?text=...`).
  - Botón de **Mail** (`mailto:<email>`).

### Esquema TypeScript (`src/data/veterinarios.json`)
```ts
export type ModalidadAtencion = "Presencial" | "Virtual" | "Presencial y Virtual";

export interface Veterinario {
  id: string;
  nombreCompleto: string;      // Se renderiza precedido por "M.V. "
  matriculaProvincial: string; // Ej: "M.P. 14203"
  especialidad: string;        // Ej: "Clínica General / Cannabis Medicinal"
  modalidad: ModalidadAtencion;
  whatsapp: string;            // Número en formato internacional sin '+', ej: "5491123456789"
  email: string;               // Ej: "contacto@ejemplo.com"
}

export interface LocalidadNode {
  id: string;
  nombre: string;
  cx: number;                  // Coordenada X relativa al viewBox 0 0 1000 1000 del SVG
  cy: number;                  // Coordenada Y relativa al viewBox 0 0 1000 1000 del SVG
  veterinarios: Veterinario[];
}

export interface ProvinciaNode {
  id: string;                  // ID del path en SimpleMaps (ej. "AR-B", "AR-X", "AR-C")
  nombre: string;              // Ej: "Buenos Aires", "Córdoba", "CABA"
  cx: number;                  // Coordenada X del círculo contador provincial
  cy: number;                  // Coordenada Y del círculo contador provincial
  localidades: LocalidadNode[];
}
```

---

## 3. Design System (`src/styles/global.css`) — Uso Estricto

El proyecto utiliza **Tailwind CSS v4** con tokens semánticos definidos en `@theme` dentro de `src/styles/global.css`.

### Reglas Inquebrantables de Estilo
1. **Prohibido usar colores por defecto de Tailwind** (`slate-*`, `gray-*`, `emerald-*`, `indigo-*`, etc.) o hexadecimales hardcodeados en componentes.
2. **Usar exclusivamente las utilidades semánticas del Design System:**

| Categoría | Tokens / Clases de Tailwind v4 Disponibles | Uso Principal |
| :--- | :--- | :--- |
| **Brand Primary (Violeta)** | `bg-primary`, `text-primary`, `border-primary`, `hover:bg-primary-hover`, `active:bg-primary-active`, `bg-primary-subtle`, `text-primary-foreground` | Provincias activas, encabezados clave, focos, acciones principales |
| **Brand Secondary / Accent (Verde)** | `bg-secondary`, `text-secondary`, `hover:bg-secondary-hover`, `active:bg-secondary-active`, `bg-secondary-subtle`, `text-secondary-foreground`, `bg-accent`, `text-accent`, `bg-accent-subtle` | Puntos `<circle>` interactivos, badges de modalidad, CTA de WhatsApp |
| **Superficies y Fondos** | `bg-bg`, `bg-bg-subtle`, `bg-surface`, `bg-surface-muted`, `bg-surface-inverse` | Fondo de página (`bg-bg`), tarjetas/modal (`bg-surface`), provincias sin veterinarios (`fill-surface-muted`) |
| **Texto** | `text-text`, `text-text-muted`, `text-text-subtle`, `text-text-inverse` | Jerarquía de lectura |
| **Bordes** | `border-border`, `border-border-strong`, `border-border-focus` | Divisores de tarjetas, bordes del modal y trazos (`stroke-surface` / `stroke-border`) |
| **Estados** | `success`, `info`, `warning`, `danger` (y sus variantes `-subtle` y `-text`) | Mensajes de estado y etiquetas semánticas |
| **Tipografía** | `font-display` (*Barlow Condensed*), `font-sans` (*Montserrat*), `font-mono` (*JetBrains Mono*) | `font-display` en títulos (`h1`–`h6`), `font-sans` en UI, `font-mono` en matrículas y contadores |
| **Espaciado Semántico** | `p-xs` (4px), `p-sm` (8px), `p-md` (16px), `p-lg` (24px), `p-xl` (32px) (igual para `m-*`, `gap-*`, `px-*`, `py-*`) | Consistencia de layout en tarjetas y modal |
| **Radios de Borde** | `rounded-none`, `rounded-sm` (4px), `rounded-md` (8px), `rounded-lg` (12px), `rounded-xl` (16px), `rounded-full` | Botones, badges y ventana modal |

---

## 4. Estándares de Plataforma Web (`modern-web-guidance`)

Antes de crear o modificar cualquier componente HTML, CSS o JS cliente, **ejecutar siempre la búsqueda de `modern-web-guidance`**:
```sh
npx.cmd -y modern-web-guidance@latest search "<query>"
```

### Reglas Aplicadas de `modern-web-guidance`

1. **Modal de Localidad (`dialog`, `light-dismiss-a-dialog`, `prevent-page-scroll-under-modal-dialog`):**
   - Usar el elemento nativo `<dialog id="locality-dialog" closedby="any" aria-labelledby="locality-dialog-title">` y abrirlo con `dialog.showModal()`.
   - **NO** agregar `role="dialog"`, `aria-modal="true"`, `inert` manual ni trampas de foco en JavaScript (el navegador ya lo provee nativamente con `showModal()`).
   - **NO** establecer `display` incondicional sobre `dialog` (rompe el estado cerrado); usar `dialog[open]` si requiere flexbox/grid.
   - **Contención de Scroll en CSS puro:** Mantener en `global.css`:
     ```css
     dialog:modal {
       overscroll-behavior: contain;
     }
     dialog::backdrop {
       overflow: hidden;
       overscroll-behavior: contain;
     }
     ```
     Jamás bloquear el scroll aplicando `overflow: hidden` o `position: fixed` a `<html>` o `<body>`.
   - **Fallback obligatorio para `closedby="any"` (Safari/iOS):**
     ```js
     if (!('closedBy' in HTMLDialogElement.prototype)) {
       const outside = (e, dialog) => {
         const r = dialog.getBoundingClientRect();
         return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
       };
       let pressedOutside = false;
       dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
       dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
     }
     ```

2. **Accesibilidad y Navegación del Mapa SVG (`accessibility`):**
   - Declarar `<html lang="es-AR">` en las páginas.
   - Envolver el contenido en landmarks semánticos (`<header>`, `<main>`, `<footer>`).
   - Cada nodo interactivo del SVG (provincia activa o círculo de localidad) debe ser operable por teclado y lector de pantalla:
     - Atributos: `tabindex="0"`, `role="button"`, `aria-label="Provincia de Córdoba: 12 veterinarios"` (o `"Localidad de Villa Carlos Paz: 4 veterinarios"`).
     - Eventos de teclado: `Enter` en `keydown` y `Space` en `keyup` (previniendo el scroll en `keydown` de `Space`).
     - Indicador de foco: `:focus-visible` con `outline` de contraste `>= 3:1` (nunca `outline: none` sin reemplazo).
     - Tamaño mínimo de toque (`target size`): garantizar áreas de al menos `24x24px` CSS en punteros táctiles (`@media (pointer: coarse)`).
   - Respetar preferencias de movimiento reducido (`@media (prefers-reduced-motion: reduce)`) haciendo instantánea la transición del `viewBox` cuando el usuario lo solicite.

---

## 5. Comandos de Desarrollo en Astro

Al iniciar el servidor de desarrollo, usar modo background:
```sh
astro dev --background
```
Gestionar con `astro dev stop`, `astro dev status`, y `astro dev logs`.
Para validar tipos y compilación estática:
```sh
npm run build
```
