# Nova Health — T8

Aplicación web de atención médica construida con Next.js 16 App Router,
TypeScript y React 19.

- Repositorio: https://github.com/celtaced/kfsj/tree/main/T8
- Sitio local: http://localhost:3008
- Sitio público: pendiente de desplegar en Vercel

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Landing de presentación y datos destacados |
| `/servicios` | Catálogo de servicios médicos |
| `/especialistas` | Equipo profesional |
| `/reservar` | Formulario interactivo de reserva |
| `/api/appointments` | Route Handler GET/POST para citas |

## Instalación local con Docker

```powershell
Set-Location "C:\Users\carlos_dubon\OneDrive - Alsicorp\Escritorio\K\T8"
Copy-Item .env.example .env.local
docker compose build
docker compose run --rm --no-deps web npm ci
docker compose up -d
```

Abre http://localhost:3008.

```powershell
docker compose run --rm --no-deps web npm run lint
docker compose run --rm --no-deps web npm run build
docker compose logs --tail 60 web
docker compose stop
```

No se requiere base de datos externa ni claves API. Las citas creadas se
mantienen en memoria durante la ejecución del servidor.

## Variables de entorno

Consulta `.env.example`. `NEXT_PUBLIC_SITE_URL` identifica la URL pública de
la aplicación. No hay credenciales sensibles en este proyecto.

## Despliegue

El despliegue objetivo es Vercel, con Root Directory `T8` y Framework Preset
Next.js. No uses el Dockerfile como comando de build en Vercel.

## Vibe Coding

El proceso iterativo y las decisiones técnicas están documentados en
[VIBE_CODING.md](VIBE_CODING.md).
