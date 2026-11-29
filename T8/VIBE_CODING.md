# Bitácora de Vibe Coding

## Prompt principal

“Construye una aplicación Next.js 16 profesional y responsive para una clínica,
usa App Router y TypeScript, incluye al menos cuatro rutas, una API interna,
estados de carga y error, diseño responsive y despliegue mediante Docker.”

## Iteraciones

1. Se estableció una arquitectura App Router con páginas públicas y un Route
   Handler interno.
2. Se creó una identidad visual clara con tipografía editorial, colores suaves
   y componentes reutilizables.
3. Se implementó el formulario como Client Component con `useState`, `useEffect`
   y consumo de `/api/appointments`.
4. Se agregaron estados de carga, éxito, validación y error, además de estados
   globales `loading`, `error` y `not-found`.
5. Se preparó Docker para reproducir el entorno local sin depender de Node.js
   instalado en Windows.

## Decisiones técnicas

- No se agregó una API externa para evitar claves, cuotas y fallos de
  disponibilidad; el API interna satisface el consumo requerido.
- Las citas se almacenan temporalmente en memoria para mantener un demo
  funcional y sin infraestructura adicional.
- Se utilizó CSS responsivo en lugar de Tailwind para mantener dependencias
  mínimas.
- Se separó la lógica de navegación y el formulario para favorecer claridad.

## Desafíos

- El principal desafío fue mantener una experiencia completa sin una base de
  datos externa. Se resolvió con un Route Handler funcional y persistencia
  temporal durante la sesión del servidor.
- La navegación móvil necesitaba interacción sin librerías externas. Se resolvió
  con un Client Component y estado local.
