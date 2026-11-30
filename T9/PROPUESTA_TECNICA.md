# Propuesta técnica — Sistema de captación y administración de leads para LeadSpark

**Tarea:** T9 · Propuesta técnica de sistema
**Versión:** 2.0 · 30 de noviembre de 2026
**Audiencia:** Dirección, marketing, ventas y equipo técnico
**Tipo:** MVP académico con ruta explícita a producción

## 1. Resumen ejecutivo

LeadSpark necesita una forma consistente de recibir prospectos, asignar una
persona responsable, registrar seguimientos y conocer qué canales producen
oportunidades. Se propone un sistema web responsive que centraliza la captura
de leads desde formularios propios y la gestión del ciclo comercial en un
tablero compartido.

El MVP prioriza tres resultados: reducir registros sin responsable, hacer
visible el próximo seguimiento y medir el avance por etapa y fuente. La
propuesta no afirma que LeadSpark tenga hoy una tasa específica de pérdida:
esa línea base se debe obtener durante el descubrimiento. Como escenario
ilustrativo, si una empresa recibiera 200 leads al mes y el 10% quedara sin
seguimiento dentro del plazo acordado, habría 20 oportunidades en riesgo;
el valor comercial se calculará con la tasa de conversión y el valor promedio
real de LeadSpark, no con cifras inventadas.

Para demostrar el flujo se puede usar un entorno gratuito con **datos
ficticios**. Si LeadSpark va a almacenar datos reales de prospectos, el piloto
gratuito no se debe confundir con una plataforma comercial: se requiere
aprobación del proveedor, respaldo probado, revisión legal y un presupuesto
para el nivel de servicio adecuado.

## 2. Análisis del caso y supuestos

### 2.1 Problema de negocio

Sin una fuente única de información, los contactos recibidos por formularios,
correo, llamadas o campañas pueden quedar en bandejas o archivos separados.
Eso dificulta contestar a tiempo, asignar responsabilidades, evitar duplicados
y saber qué canal genera clientes. Las consecuencias que se deben investigar
con LeadSpark son:

- prospectos sin asignación o sin siguiente acción;
- respuesta tardía y seguimientos olvidados;
- contactos duplicados o datos incompletos;
- falta de trazabilidad de fuente y campaña;
- reportes manuales que consumen tiempo y no concilian con el trabajo real.

### 2.2 Datos faltantes y supuestos de trabajo

La consigna describe el objetivo del sistema, pero no entrega volúmenes,
procesos actuales, SLA comercial, ticket promedio, integraciones existentes ni
estructura del equipo de LeadSpark. Se consideran hipótesis que se deben
confirmar en entrevistas, no hechos del cliente.

1. LeadSpark es una organización que genera prospectos y un equipo de ventas
   debe atenderlos.
2. El primer canal será un formulario web administrado por LeadSpark y una
   opción de registro manual para llamadas/referidos.
3. En el MVP, la asignación será manual desde una cola visible; no se impondrá
   un algoritmo de reparto sin conocer turnos, territorios o reglas del equipo.
4. No se conectarán correo, WhatsApp, Meta Lead Ads, Google Ads ni un CRM
   externo hasta que LeadSpark elija el proveedor y autorice sus permisos.
5. Se capturarán solo los datos necesarios para responder la solicitud y se
   definirá con asesoría apropiada la base legal, el aviso de privacidad y la
   retención aplicables al negocio y sus jurisdicciones.

### 2.3 Cómo cuantificar el impacto sin inventar datos

Durante el descubrimiento, exportar una muestra anonimizada del proceso actual
o medir dos semanas de operación. Definir:

- **Tasa de leads sin seguimiento en plazo** =
  leads sin actividad dentro del SLA / leads recibidos.
- **Tiempo de primera respuesta** = mediana y percentil 90 entre captura y
  primer contacto registrado.
- **Duplicados** = leads marcados como duplicado / leads recibidos.
- **Conversión por etapa/fuente** = leads que avanzan a la etapa siguiente /
  leads que ingresaron a la etapa.
- **Oportunidades potencialmente desatendidas** =
  leads sin responsable o seguimiento vencido.
- **Valor estimado en riesgo** =
  oportunidades desatendidas × conversión histórica comparable × valor
  promedio de venta. Reportar como estimación y declarar los datos usados.

El escenario de 200 leads mensuales y 10% sin seguimiento solo ilustra la
fórmula: no es una medición de LeadSpark. La meta del piloto es reducir al
menos 50% la tasa de leads sin seguimiento frente a la línea base, siempre que
la muestra y el SLA acordado sean comparables.

## 3. Stakeholders y necesidades

| Stakeholder | Necesidad / preocupación | Respuesta de la propuesta | Indicador |
|---|---|---|---|
| Dirección / CEO | Retorno, costos, riesgo reputacional y previsibilidad de ventas. | Panel de embudo y costos; piloto con metas medibles antes de escalar. | Variación de leads sin seguimiento, conversión y costo mensual; valores de partida se medirán. |
| Marketing | Saber qué campañas generan leads que avanzan, no solo formularios. | Fuente, UTM/campaña y embudo por canal; exportación agregada. | Leads válidos y tasa de avance por fuente/campaña, con ventana temporal declarada. |
| Gerente de ventas | Distribuir carga, identificar bloqueos y priorizar seguimientos. | Cola de leads sin responsable, filtros por etapa y recordatorios de siguiente acción. | Leads con dueño, seguimientos vencidos y tiempo de primera respuesta. |
| Ejecutivo/a de ventas | Ver contexto y próximos pasos sin buscar en hojas o correos. | Ficha individual, historial de actividades y próxima acción. | Tiempo para localizar un lead y registrar un seguimiento en prueba de usabilidad. |
| Prospecto / cliente potencial | Entender qué datos comparte y recibir respuesta pertinente. | Formulario corto, aviso de privacidad claro y consentimiento separado para marketing opcional. | Tasa de formularios válidos, errores de envío y solicitudes de baja atendidas. |
| Administrador/a del sistema | Dar acceso correcto, corregir datos y resolver solicitudes de privacidad. | Roles mínimos, auditoría de cambios y procesos de exportación/eliminación. | Accesos revisados periódicamente; solicitudes atendidas conforme a política. |
| Desarrollo / operaciones | Entregar cambios confiables y prevenir filtraciones de PII. | Docker, pruebas, CI/CD, secretos aislados y ambientes separados. | PRs con checks verdes, incidentes, fallos de despliegue y tiempo de recuperación. |

### Mensajes de valor (Qué / Por qué / Impacto)

- **Dirección:** “Centralizamos los prospectos y hacemos visible cuáles no
  recibieron atención; podremos estimar las oportunidades en riesgo con la
  conversión y el valor de venta reales, antes de decidir una inversión mayor.”
- **Marketing:** “Relacionamos cada contacto con su fuente para saber qué
  campañas generan oportunidades calificadas, no solo volumen de formularios.”
- **Ventas:** “Cada lead tendrá responsable e indicará la próxima acción; el
  objetivo medible del piloto es reducir al menos 50% los seguimientos vencidos
  frente a la línea base.”
- **Prospecto:** “Pedimos solo los datos necesarios para atender tu solicitud
  y explicamos cómo se usarán; las comunicaciones promocionales se solicitan
  por separado.”
- **Equipo técnico:** “Las pruebas de autorización y los checks automáticos
  bloquean cambios que puedan exponer contactos o romper el flujo de atención.”

Son objetivos a validar, no resultados ya logrados.

## 4. Objetivos, alcance y requisitos

### 4.1 Funcionalidades MVP

1. **Captura pública:** formulario con nombre, un medio de contacto (correo o
   teléfono), motivo de contacto y aceptación del aviso; consentimiento
   promocional opcional y no premarcado.
2. **Registro manual:** usuarios autorizados pueden registrar leads recibidos
   por llamada o referido, identificando fuente.
3. **Detección de duplicados:** normalizar correo/teléfono y advertir posibles
   coincidencias al personal; no revelar a un visitante si ya existe un
   registro con esos datos.
4. **Gestión de pipeline:** etapas configurables iniciales `Nuevo`,
   `Asignado`, `Contactado`, `Calificado`, `Propuesta`, `Ganado` y `Perdido`.
   Cierre como `Perdido` requiere motivo.
5. **Responsable y actividad:** asignación manual, notas operativas, historial
   de cambios y fecha de siguiente contacto.
6. **Búsqueda, filtros y tablero:** por etapa, responsable, fuente, campaña y
   próxima acción. La información de contacto se ve solo según rol.
7. **Indicadores:** volumen por fuente, avance entre etapas, tiempo de primera
   respuesta y seguimientos vencidos. Definir cada cálculo y periodo.
8. **Administración:** altas/bajas de usuarios, roles, fuentes y campañas por
   administrador.
9. **Privacidad:** exportar datos requeridos y tramitar corrección o
   eliminación de un contacto según la política aprobada.

### 4.2 Fuera del MVP

Envíos de correo/WhatsApp, llamadas desde la aplicación, enriquecimiento
automático de datos, scoring por IA, sincronización con Salesforce/HubSpot,
integración con Meta/Google Lead Ads, pagos, contratos y atribución
multitoque. Se incorporarán solo con un caso de negocio, proveedor aprobado,
presupuesto y revisión de privacidad.

### 4.3 Criterios de aceptación

| ID | Requisito | Criterio de aceptación |
|---|---|---|
| F-01 | Capturar prospecto | Una solicitud válida crea un lead en estado `Nuevo`; la interfaz confirma recepción sin revelar registros existentes. |
| F-02 | Validación | El servidor exige nombre y al menos un medio de contacto; valida formatos, límites y consentimiento; rechaza campos manipulados. |
| F-03 | Seguimiento | Personal autorizado asigna responsable y próxima acción; queda fecha, actor y cambio en el historial. |
| F-04 | Duplicados | El personal recibe advertencia por coincidencia normalizada; la política de fusión conserva historial y no elimina silenciosamente registros. |
| F-05 | Pipeline | Cambios de etapa siguen transiciones permitidas; `Perdido` exige motivo y `Ganado` registra fecha de cierre. |
| F-06 | Indicadores | Dashboard muestra fuente/periodo y calcula con definición documentada; no confunde formularios con ventas. |
| F-07 | Roles | Un vendedor accede solo al alcance autorizado; marketing ve agregados y dirección ve los reportes necesarios. |
| F-08 | Privacidad | Consentimientos y su fecha/origen son trazables; exportación, rectificación y eliminación siguen una política revisada. |
| NF-01 | Rendimiento | En staging, endpoints de captura y consulta responden en ≤2.5 s p95 bajo carga de prueba acordada y registrada. |
| NF-02 | Seguridad | Pruebas con dos usuarios confirman que nadie puede acceder a leads fuera de su rol; no hay vulnerabilidades altas/críticas pendientes sin excepción aprobada. |
| NF-03 | Calidad | CI ejecuta lint, TypeScript, unitarias, integración y build; cobertura ≥70% en lógica de dominio, priorizando ramas críticas. |
| M-01 | Operación | Reducir al menos 50% la tasa de leads sin seguimiento frente a una línea base de dos semanas, una vez acordado el SLA. |
| M-02 | Usabilidad | En una prueba moderada con 5–8 personas, al menos 90% completa captura y asignación sin ayuda; validar muestra y tareas antes del piloto. |

La cobertura de pruebas es una señal, no una prueba de calidad por sí sola.
Las metas se revalidan tras medir el proceso real.

## 5. Diseño técnico

### 5.1 Arquitectura lógica

```mermaid
flowchart LR
  P[Prospecto] -->|HTTPS formulario| N[Next.js App Router]
  V[Ventas, marketing y dirección] -->|HTTPS + autenticación| N
  N -->|Route Handler valida y aplica permisos| DB[(PostgreSQL)]
  N -->|sesión y roles| AUTH[Supabase Auth]
  DB --> RLS[Row Level Security]
  GH[GitHub Actions] -->|CI y pruebas| ST[Preview / staging]
  GH -->|aprobación y build| PRD[Producción]
  N -. opcional futuro .-> EMAIL[Proveedor de correo aprobado]
  N -. opcional futuro .-> CRM[CRM / Ads / WhatsApp]
```

### 5.2 Stack recomendado

| Capa | Tecnología | Justificación |
|---|---|---|
| UI y servidor web | Next.js 16+ App Router, React, TypeScript | Ya trabajado en el curso; renderizado de páginas, formularios y Route Handlers en una sola aplicación. |
| Persistencia | PostgreSQL administrado en Supabase | Relaciones entre contacto, lead, campaña y actividades; Auth/RLS para control por usuario. |
| Identidad | Supabase Auth | Login para el equipo; políticas y roles controlados en servidor y base de datos. |
| Interfaz | CSS responsive o Tailwind | Formularios cortos y dashboard adaptable; accesibilidad desde componentes y estados. |
| CI/CD | GitHub Actions | Lint, tipos, pruebas, auditoría, build y despliegue condicionado a rama/ambiente. |
| Desarrollo local | Docker / Compose y Supabase CLI | Node y servicios repetibles; base local con datos ficticios y volúmenes de desarrollo. |
| Hosting de prototipo | Vercel Hobby | Previews convenientes para un ejercicio académico con datos sintéticos, si el uso cumple los términos y cuotas vigentes. |

Para operación real de LeadSpark, validar términos del proveedor y requisitos
de seguridad antes de alojar PII. Si la organización requiere una nube bajo su
control, una alternativa coherente con M5 es AWS: aplicación en App Runner o
ECS/Fargate, RDS PostgreSQL en subred privada, IAM de mínimo privilegio,
Secrets Manager y monitoreo. API Gateway/ALB se agrega solo si la carga y los
requisitos justifican el costo y la complejidad.

### 5.3 Datos principales

- `contacts`: nombre, correo/teléfono normalizados, timestamps y preferencias
  de contacto; almacenar solo los campos necesarios.
- `leads`: contacto, fuente/campaña, etapa, responsable, SLA/fecha siguiente
  acción, estado, fechas y motivo de cierre.
- `lead_activities`: cambios de etapa, asignaciones y seguimientos con actor,
  timestamp y tipo; minimizar notas libres con información sensible.
- `sources` y `campaigns`: canal, identificador y UTMs permitidos.
- `users` / roles: referencia a identidad Auth, rol y alcance del equipo.
- `consent_records`: propósito, texto/versión del aviso, estado, fecha y
  origen; separar respuesta a solicitud de marketing promocional.
- `audit_events`: actor y acción administrativa sin contraseñas, tokens ni
  valores innecesarios de PII.

Correo o teléfono se normalizan para detectar coincidencias, pero no se deben
usar como identificador de sesión. Las consultas son parametrizadas. La clave
`service_role` jamás llega al cliente. RLS limita filas y operaciones además
de los controles del servidor.

### 5.4 Endpoints propuestos

| Método y ruta | Acceso | Comportamiento |
|---|---|---|
| `POST /api/leads` | Público, limitado | Validar formulario, guardar consentimiento/origen, marcar duplicado potencial sin revelar coincidencias. |
| `GET /api/leads` | Ventas/dirección según rol | Listado paginado con filtros permitidos. |
| `GET /api/leads/:id` | Rol y alcance autorizados | Ficha y actividades visibles al usuario. |
| `PATCH /api/leads/:id` | Usuario autorizado | Cambiar asignación/etapa/próxima acción mediante transiciones válidas. |
| `POST /api/leads/:id/activities` | Usuario autorizado | Registrar llamada, seguimiento o nota de trabajo. |
| `GET /api/reports/funnel` | Dirección/marketing | Métricas agregadas y filtradas por permisos. |
| `POST /api/admin/users` | Administrador | Administrar acceso solo mediante flujo protegido; no hay autoasignación de rol admin. |

## 6. Servicios externos y variables

**No se necesita crear Supabase, Vercel, AWS ni otra cuenta para entregar esta
propuesta.** Tampoco se requiere una API externa para el MVP planteado: el
formulario propio se comunica con un Route Handler interno y los leads se
administran en la base de datos.

Servicios que podrían solicitarse más adelante, solo si LeadSpark los aprueba:

- correo transaccional para acuse/seguimiento;
- servicio anti-bot (por ejemplo, Turnstile) si honeypot y rate limit no bastan;
- integración con CRM, formularios Ads o WhatsApp;
- proveedor de monitorización/alertas y respaldos externos.

Cada integración requiere definir proveedor, cuenta, permisos, costos, aviso y
consentimiento aplicable, y gestionar sus credenciales en secretos. No incluir
tokens en Git ni pedir al usuario que los copie al chat. Si se autoriza el
desarrollo de una integración, se solicitará primero qué servicio está
aprobado por LeadSpark y quién administra sus credenciales.

Variables de ejemplo para una futura `.env.example` (sin valores reales):

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 7. Seguridad, privacidad y checklist

Los leads contienen datos personales de contacto. La aplicación debe tratar
esa información como confidencial; limitar acceso, uso, retención y divulgación.
El aviso de privacidad, consentimiento, retención y atención de solicitudes
deben revisarse con asesoría legal competente para los mercados donde opere
LeadSpark; este documento no constituye asesoría jurídica.

| Riesgo específico | Mitigación | Evidencia previa a lanzamiento |
|---|---|---|
| Acceso horizontal/IDOR: cambiar ID de lead para leer otro vendedor | RLS y autorización por rol/alcance en servidor; no confiar en IDs ocultos del frontend. | Tests negativos con dos vendedores y cuenta anónima. |
| Escalada de privilegios a manager/admin | Rol asignado por administrador; autorización central; cambios de rol auditados; MFA para cuentas privilegiadas. | Vendedor no puede modificar roles ni leer el reporte restringido. |
| Exposición de datos por API o reportes | Respuestas mínimas, paginación, campos permitidos por rol, agregados para marketing; ocultar datos en logs. | Revisión de payloads y logs con datos sintéticos. |
| Inyección SQL/filtrado inseguro | Consultas parametrizadas; allowlist para filtros/orden; validación de esquemas y límites de longitud. | Tests de inputs malformados y revisión de consultas. |
| XSS por notas o formularios | Renderizar texto escapado, no aceptar HTML arbitrario, CSP, sanitizar salidas donde corresponda. | Prueba de cadenas de script en datos visibles. |
| Spam, bots y abuso del formulario | Rate limiting, honeypot, límite de payload, validación server-side y alertas de picos; CAPTCHA solo si se elige proveedor. | Pruebas de frecuencia y error controlado sin saturar base. |
| Credential stuffing / toma de cuentas | MFA para administradores, políticas de autenticación, rate limit, recuperación segura y revocación de sesiones. | Pruebas de login, recuperación y desactivación de usuario. |
| Consentimiento no válido o uso promocional indebido | Consentimientos separados por propósito, evidencia de texto/fecha, baja simple y proceso de supresión. | QA del formulario y revisión legal antes de capturar contactos reales. |
| Filtración de secretos | `.env.local` ignorado, gestor de secretos, escaneo en PR, mínimo privilegio y rotación si hay exposición. | Escaneo de repositorio y variables por ambiente. |
| Pérdida de leads | Backups independientes, prueba de restauración, exportación controlada y política de retención. | Restore test documentado y responsables/RPO/RTO aprobados. |

### Checklist pre-lanzamiento

- [ ] Alcance, fuentes de leads y SLA confirmados con marketing/ventas.
- [ ] Aviso de privacidad, consentimiento, retención y eliminación revisados
  para jurisdicción y uso real.
- [ ] Leads de producción nunca se copian a desarrollo, pruebas, Issues o
  capturas compartidas; se usan datos sintéticos.
- [ ] `.env*` ignorado; `.env.example` solo nombres; secretos solo en el gestor
  de Vercel/GitHub/AWS aprobado.
- [ ] HTTPS, redirección, CSP, HSTS, X-Content-Type-Options y protección
  anti-framing revisados.
- [ ] RLS habilitada en tablas con PII y probada por rol, usuario, equipo y
  anónimo.
- [ ] Captura valida consentimiento y no marca promocional por defecto.
- [ ] Rate limits, payload máximo, errores no enumerables y controles
  anti-bot comprobados.
- [ ] Dependencias y código revisados; no quedan vulnerabilidades críticas/
  altas sin tratamiento aprobado.
- [ ] Pruebas funcionales, integración, E2E crítica y build pasan.
- [ ] Logs no contienen PII innecesaria, tokens, contraseñas ni payloads
  completos de formularios.
- [ ] Backup y restauración probados; rollback de aplicación y migraciones
  ensayado.
- [ ] Roles, accesos, alertas, contacto de incidentes y plan de respuesta
  documentados.
- [ ] Cuotas/costos y condiciones del plan revisadas por responsable.

## 8. QA, testing y Docker

Aplicando la pirámide de M5: muchas pruebas unitarias, integración suficiente
para autorización y base de datos, y pocos E2E para flujos críticos.

- **Unitarias (Vitest):** validación de formulario, normalización, detección de
  coincidencias, transición de etapas, cálculo de conversión y SLA. Usar
  Arrange–Act–Assert y datos deterministas.
- **Dobles de prueba:** fake/stub de correo o CRM en tests; nunca enviar
  mensajes ni crear leads reales durante la suite. Mocks solo para verificar
  interacciones necesarias.
- **Integración:** formularios y Route Handlers con PostgreSQL local; matriz
  visitante/vendedor A/vendedor B/manager/admin; consentimientos y migraciones.
- **E2E (Playwright):** dos recorridos principales: un prospecto envía solicitud
  y ventas la asigna/actualiza; marketing revisa un embudo agregado sin ver
  información de contacto restringida.
- **No funcionales:** móvil/teclado, rendimiento bajo volumen acordado,
  análisis de dependencias y DAST pasivo en Preview.

Docker normaliza Node y dependencias en Windows, CI y desarrollo. Compose
futuro contendrá Next.js y Supabase local/servicios necesarios, con red privada
entre contenedores, puerto web ligado a `127.0.0.1`, `.env.local` fuera de Git
y volúmenes nombrados solo para datos locales que deban persistir. Las
imágenes de producción serán mínimas y el proceso se ejecutará como usuario no
root. Los contenedores son efímeros: la información real persiste en la base de
datos, no en la capa escribible del contenedor.

## 9. CI/CD basado en GitHub Actions

### Ramas y ambientes

- `feature/<id>-<descripcion>` → PR revisada hacia `staging`.
- `staging` → preview con datos sintéticos y secretos aislados; validar E2E y
  aprobar por marketing/ventas.
- PR de `staging` a `main` → checks y revisión; no se salta el gate.
- `main` → producción mediante GitHub Environment `production`, con aprobación
  humana, secretos productivos y smoke test.
- Proteger ramas; requerir checks verdes; cancelar ejecuciones obsoletas.
  Los PRs desde forks no reciben secretos.

### Etapas del pipeline

1. **CI por PR/push:** `npm ci`, lint, TypeScript, pruebas unitarias,
   integración con DB de prueba, `npm audit`, build y revisión de secretos.
2. **Preview en `staging`:** desplegar con variables sintéticas y sin acceso a
   la base productiva; ejecutar E2E/smoke y aprobar antes de promoción.
3. **Producción en `main`:** aprobación del Environment, despliegue, smoke test
   de captura/login/pipeline, revisión de logs y posibilidad de rollback.
4. **Cambios de base de datos:** migraciones revisadas y compatibles; no usar
   cambios destructivos sin respaldo, estrategia expand/contract y recuperación.

La [plantilla de GitHub Actions](anexos/ci-cd.yml) documenta el pipeline para
la aplicación futura; no se activa en la raíz del repositorio porque T9 es la
propuesta y no contiene una aplicación Next.js. Antes de usarla se debe crear
el proyecto, fijar Vercel CLI en el lockfile y fijar las acciones de terceros a
SHA completos. Los secretos de deploy solo estarán disponibles en ambientes
protegidos y ramas aprobadas.

## 10. Alternativas, costos y justificación

### 10.1 Alternativas de plataforma

| Alternativa | Encaje | Riesgos/costo | Recomendación |
|---|---|---|---|
| Next.js + Supabase + Vercel | Rápida para validar formularios y dashboard con equipo pequeño. | Free tiene cuotas y límites; Vercel Hobby no debe asumirse apto para uso comercial; Supabase Free puede pausar proyectos inactivos y no ofrece las garantías de un nivel productivo. | Prototipo académico con datos ficticios solamente. |
| AWS App Runner/ECS + RDS + IAM/Secrets Manager | Más control operacional, red privada y camino de escala; refleja arquitectura cloud M5. | Mayor configuración y costo variable; IAM/VPC/backups/monitoreo requieren operación competente. Free tier/créditos no garantizan costo cero permanente. | Evaluar para operación real si LeadSpark ya tiene AWS aprobado y personal responsable. |
| PostgreSQL en VM propia | Control total de configuración. | Parches, backups, monitoreo, acceso y recuperación quedan a cargo del equipo. | No recomendado para MVP ni para un equipo junior sin operación. |

### 10.2 Estimación de costos

Precios/planes consultados al 30-11-2026; reconfirmar al contratar. USD, antes
de impuestos y cargos por uso.

| Rubro | Demo académica con datos sintéticos | Producción con leads reales |
|---|---:|---|
| GitHub Actions | USD 0 en runners estándar de repositorio público | USD 0 en público según límites vigentes; para repo privado revisar minutos/almacenamiento incluidos en el plan. |
| Vercel | Hobby USD 0, si cumple términos y cuotas | Plan/elegibilidad comercial y uso deben aprobarse; cotizar el plan aplicable. |
| Supabase | Free USD 0; cuotas actuales listan 500 MB DB y 1 GB Storage; inactividad puede pausar proyecto tras 7 días. | Supabase Pro figura desde USD 25/mes; verificar cómputo, límites, respaldo, retención e impuestos. |
| Dominio | USD 0 usando subdominio | Opcional, precio anual depende de TLD/registrador; cotizar. |
| Email, CRM, Ads o WhatsApp | No requerido, USD 0 | No cotizado; depende del proveedor, volumen y funcionalidades. |
| AWS alternativo | No necesario | No estimar como gratis; calcular por región, RDS, cómputo, tráfico, secretos, logs, backups y ambientes. |

La demo puede tener costo mensual de infraestructura de **USD 0** si permanece
dentro de los planes y términos gratuitos y solo usa registros ficticios. El
costo mínimo de una operación real no se fija en esta propuesta: debe incluir
hosting comercial permitido, base de datos con respaldo, dominio, monitoreo y
posibles servicios de comunicación. No se debe lanzar producción con datos de
prospectos solo porque una cuota gratuita esté disponible. La opción AWS se
debe estimar en [AWS Pricing Calculator](https://calculator.aws/).

Fuentes oficiales de planes y límites: [Supabase pricing](https://supabase.com/pricing),
[Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing),
[Vercel pricing](https://vercel.com/pricing), [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
y [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions).
Los límites pueden cambiar; verificar antes de crear recursos.

## 11. Plan de implementación

Estimación de referencia: una persona desarrolladora junior y participación
parcial de ventas/marketing, **tres sprints de dos semanas**. No incluye
migración masiva ni integración externa.

| Sprint | Trabajo | Criterios de salida |
|---|---|---|
| 1 — Descubrimiento y captura (semanas 1–2) | Entrevistas, SLA y mapa de proceso; definir PII/consentimiento; UX; modelo; Docker; formulario público y CI base. | Línea base definida; formulario valida y crea lead de prueba; aviso revisado; CI pasa. |
| 2 — Pipeline y acceso (semanas 3–4) | Auth/roles/RLS, asignación, etapas, actividad, duplicados, filtros y dashboard inicial. | Matriz de permisos pasa; ventas completa asignación/seguimiento; marketing ve agregado. |
| 3 — Validación y piloto (semanas 5–6) | E2E, accesibilidad, carga acotada, audit, backup/restore, UAT con equipo y capacitación. | Checklist aprobado; métricas acordadas; rollback y restauración probados; decisión de producción documentada. |

### Riesgos de ejecución

| Riesgo | Mitigación |
|---|---|
| Proceso comercial real difiere del supuesto | Mapear recorrido actual con ventas/marketing antes de fijar estados y SLA. |
| Datos de leads con mala calidad/duplicados | Normalización, preview antes de importar y revisión manual de fusiones. |
| Equipo no registra actividades | Capacitación, flujo de actualización corto, responsable y revisión semanal de uso. |
| Datos personales expuestos en demo | Solo datos sintéticos; evitar usar leads de clientes en repositorio, screenshots y tests. |
| Integración externa consume tiempo/costo | Mantenerla fuera del MVP; estimar por separado cuando se conozca el proveedor. |
| Métricas engañosas por ventanas diferentes | Definir denominador, periodo y fuente; comparar periodos equivalentes y anotar limitaciones. |
| Cuotas gratuitas insuficientes para operación | Alertas, presupuesto, exportación y gate para migrar antes de almacenar leads reales. |

## 12. Propuesta de pitch (PREP)

**Punto:** “Propongo un piloto que centraliza cada prospecto, su responsable y
la próxima acción.”

**Razón:** “Cuando los contactos quedan separados entre formularios, correos y
hojas, es difícil saber quién debe responder y qué campañas producen
oportunidades.”

**Ejemplo/evidencia:** “Mediremos durante dos semanas cuántos leads quedan sin
seguimiento y el tiempo de primera respuesta. Si, por ejemplo, 200 leads
mensuales tuvieran 10% sin atención en el plazo, habría 20 en riesgo; el caso
real se calculará con datos de LeadSpark.”

**Cierre/acción:** “Solicito aprobar el descubrimiento y un piloto con datos
sintéticos primero. Antes de producción revisaremos privacidad, respaldo,
costos y elegibilidad del proveedor.”

## 13. Trazabilidad académica

| Material académico | Aplicación |
|---|---|
| T3 — SOLID/separación de responsabilidades | Reglas de pipeline y conversión separadas de UI y almacenamiento; interfaces facilitan mocks y cambios. |
| T4 — MVC, rutas HTTP y Docker | Separar presentación, controlador/API y lógica; entorno local reproducible. |
| T5 — API REST, auth y permisos | Validación server-side, roles, límites de acceso, errores explícitos y pruebas de API. |
| T6 — Next.js App Router y Supabase | Server/Client Components, Postgres, Auth, RLS y protección de claves. |
| T7/T8 — arquitectura web, TypeScript y Route Handlers | Rutas, formularios, estados de carga/error, API propia y responsive. |
| M5 Semana 16 — Testing | Pirámide, AAA, dobles, cobertura como indicador y pocos E2E de alto valor. |
| M5 Semana 17 — Docker | Imágenes/contenedores, volúmenes para persistencia, redes/puertos y ciclo de vida. |
| M5 Semana 18 — Dockerfile/Compose | Capas, `RUN/COPY/ENV/CMD`, YAML y comunicación entre servicios. |
| M5 Semana 19 — AWS esencial | IaaS/PaaS, responsabilidad compartida, regiones, EC2/S3/VPC y comparación cloud. |
| M5 Semana 20 — RDS/IAM/ECS/API Gateway/ELB | Base administrada, mínimo privilegio, orquestación y escalabilidad bajo demanda. |
| M5 Semana 21 — Vibe Coding/review | IA como copiloto, contexto reproducible, revisión humana y debugging con evidencia. |
| M5 Semana 22 — Seguridad, CI/CD y stakeholders | DevSecOps, SAST/DAST, checklist, GitHub Actions, aprobación de despliegue y traducción Qué/Por qué/Impacto. |

## 14. Referencias

### Material del curso consultado

T9.md; M5S16.pdf; M5S16 Testing.pdf; M5S17.pdf; M5S17 Docker.pdf;
M5S18.pdf; M5S19.pdf; M5S19 AWS.pdf; M5S20.pdf; M5S21.pdf y M5S22.pdf.
Como contexto de proyectos previos se revisaron los README de T3, T4, T5 y T6,
además de T7.md y los requisitos/código de T8. Son materiales consultados en
el workspace, no copias incluidas en esta entrega.

### Referencias de plataforma

- [Supabase pricing](https://supabase.com/pricing)
- [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Vercel pricing](https://vercel.com/pricing)
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
- [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- [AWS Pricing Calculator](https://calculator.aws/)
