# Reglas Obligatorias del Proyecto: Mapa Listado VCA

Estas reglas aplican a todas las tareas dentro de este repositorio:

1. **Alcance Estricto:** Implementar únicamente las tareas y funcionalidades explícitamente solicitadas por el usuario en el turno actual. No agregar archivos, utilidades o features no pedidos.
2. **Design System First (`src/styles/global.css`):**
   - Prohibido usar la paleta por defecto de Tailwind (`slate`, `emerald`, `gray`, `zinc`, etc.) o colores hexadecimales hardcodeados.
   - Usar exclusivamente los tokens semánticos de `@theme`: `primary`, `primary-hover`, `primary-active`, `primary-subtle`, `primary-foreground`, `secondary`, `secondary-hover`, `secondary-active`, `secondary-subtle`, `secondary-foreground`, `accent`, `accent-hover`, `accent-subtle`, `bg`, `bg-subtle`, `surface`, `surface-muted`, `surface-inverse`, `text`, `text-muted`, `text-subtle`, `text-inverse`, `border`, `border-strong`, `border-focus`, y estados (`success`, `info`, `warning`, `danger`).
   - Tipografías: `font-display` (títulos), `font-sans` (cuerpo y controles), `font-mono` (matrículas provinciales `M.P.` y contadores numéricos).
   - Espaciados y radios semánticos: `p-xs`..`p-xl`, `gap-xs`..`gap-xl`, `rounded-sm`..`rounded-full`.
3. **Arquitectura del Mapa (0 Librerías Pesadas):**
   - El mapa de Argentina se basa en el SVG de SimpleMaps (`viewBox="0 0 1000 1000"`) dividido por `<path>` provinciales.
   - **Zoom:** Transición suave del atributo `viewBox` hacia el `getBBox()` de la provincia seleccionada + botón `"← Volver al país"`.
   - **2 Niveles de `<circle>`:**
     1. Vista País: 1 círculo por provincia activa mostrando el total de veterinarios (tanto el `<path>` como el `<circle>` disparan el zoom; provincias con 0 veterinarios quedan atenuadas y sin zoom).
     2. Vista Provincia: 1 círculo por localidad que al tocarse abre el modal con los veterinarios de esa localidad.
4. **Ficha de Veterinario en el Modal:**
   - Mostrar: Prefijo `M.V.` + Nombre completo + Matrícula provincial (`font-mono`), Especialidad, Localidad, Modalidad (`Presencial`, `Virtual` o `Presencial y Virtual`), y botones de contacto por **WhatsApp** y **Mail**.
5. **Cumplimiento de `modern-web-guidance`:**
   - Consultar `npx.cmd -y modern-web-guidance@latest search "<query>"` antes de implementar nueva UI/HTML/CSS/JS.
   - Usar `<dialog closedby="any" aria-labelledby="...">` nativo abierto con `.showModal()`, fallback JS de `closedby="any"` (`pointerdown`/`pointerup` fuera de `getBoundingClientRect()`), y contención de scroll en CSS (`overscroll-behavior: contain` en `dialog:modal` y `overflow: hidden; overscroll-behavior: contain` en `dialog::backdrop`).
