# Propuesta técnica — Colección Numismática SV

**Tarea:** T9 · Propuesta técnica de sistema  
**Versión:** 1.0 · 30 de noviembre de 2026  
**Tipo de iniciativa:** MVP académico y piloto comunitario no comercial

## 1. Resumen ejecutivo

Se propone una aplicación web responsive para que personas coleccionistas
consulten un catálogo documentado de billetes y monedas emitidos por El
Salvador, indiquen cuáles poseen y registren la condición de cada pieza.
El sistema calculará el avance de una colección con base en el catálogo
verificado y permitirá a cada persona mantener privados sus registros.

La necesidad de negocio es sustituir listas dispersas y difíciles de comparar
por un catálogo consultable con un inventario personal estructurado. El MVP
prioriza tres resultados: catálogo con fuente por registro, seguimiento de
posesión y condición, y una medición transparente del porcentaje de colección
completada.

Para validar la idea con costo de infraestructura de **USD 0 al mes**, se
recomienda Next.js, Supabase Free, GitHub Actions y Vercel Hobby, siempre que
el uso siga siendo un piloto personal/no comercial y no exceda los límites
vigentes. Esa combinación **no ofrece por sí sola garantías de disponibilidad,
respaldo o continuidad de producción**. Antes de guardar colecciones que los
usuarios no puedan permitirse perder, se debe aprobar un plan de respaldo y
restauración y presupuestar un nivel de servicio adecuado.

## 2. Contexto, problema y supuestos

### 2.1 Interpretación de la actividad

La consigna original menciona a LeadSpark, pero el coach aclaró que retiraría
esa referencia para evitar confusión y que se trabajara con una idea propia,
cumpliendo los requerimientos técnicos. Por ello, esta propuesta toma como
caso el sistema numismático salvadoreño descrito para T9.

### 2.2 Problemas que se busca resolver

1. Los registros personales en hojas de cálculo o notas no siguen un catálogo
   común; pueden duplicar, omitir o nombrar de forma distinta una misma emisión.
2. Es difícil saber qué piezas faltan y qué porcentaje de una colección se ha
   completado.
3. La condición de una pieza se registra subjetivamente y sin una escala
   compartida.
4. No existe una fuente y fecha de verificación visibles para cada ficha del
   catálogo.
5. Una colección puede revelar intereses y activos de una persona; publicarla
   por defecto puede exponerla a riesgos de privacidad o robo.

No se asume que ya exista una medición de cuántos coleccionistas usan hojas de
cálculo ni cuánto tiempo pierden. Durante el descubrimiento se medirá la línea
base con entrevistas y una tarea cronometrada. El beneficio se reportará como
comparación observada, no como una cifra inventada.

### 2.3 Supuestos y límites de alcance

- El catálogo cubre emisiones oficiales de monedas y billetes atribuidas a El
  Salvador; una persona responsable deberá validar qué cuenta como emisión y
  el período histórico exacto.
- Se excluyen del MVP billetes y monedas de otros países que circulen o hayan
  circulado en el país, fichas privadas, medallas, pruebas y variantes no
  verificadas. Se podrán reconsiderar con reglas editoriales explícitas.
- Las fuentes oficiales del Banco Central de Reserva de El Salvador y sus
  publicaciones o archivos serán el primer punto de verificación. Fuentes
  numismáticas secundarias servirán como contraste, no como autoridad única.
- Las imágenes se incorporarán solo cuando exista permiso, licencia compatible
  o sean fotografías propias del usuario.
- El MVP no autentica piezas, no determina valor de mercado, no ofrece compra o
  venta y no sustituye una evaluación profesional.
- Sin registro explícito, una pieza es **“sin estado registrado”**, no
  “no la tengo”. Así se evita interpretar el silencio como información.

## 3. Stakeholders y necesidades

| Stakeholder | Necesidad / riesgo actual | Respuesta de la propuesta | Indicador verificable |
|---|---|---|---|
| Coleccionista | Recordar piezas y variantes; conocer faltantes; proteger su inventario. | Catálogo searchable, inventario privado, condición por pieza y exportación propia. | En prueba moderada, al menos 90% de participantes completa una tarea de registro sin ayuda; establecer línea base y muestra antes de afirmar el resultado. |
| Persona principiante | Entender qué datos describen una moneda o billete y qué significa cada condición. | Fichas con lenguaje claro, campos explicados y escala de condición visible. | Al menos 90% identifica correctamente los campos obligatorios en una prueba de usabilidad. |
| Curador/a del catálogo | Evitar errores y poder corregir fichas con evidencia. | Panel editorial con roles, referencias, fecha de verificación e historial de cambios. | 100% de las fichas publicadas incluye fuente, responsable y fecha de última verificación. |
| Administrador/a de la comunidad | Conocer cobertura colectiva sin divulgar la colección de cada persona. | Estadísticas agregadas y voluntarias; ningún inventario individual público por defecto. | Las estadísticas excluyen datos personales y se activan solo con consentimiento. |
| Equipo de desarrollo / operación | Entregar cambios con bajo riesgo y mantener costos visibles. | Docker reproducible, pruebas, revisión por PR y CI/CD con aprobación de producción. | Cada PR a `main` ejecuta y pasa los controles acordados antes de integrar. |
| Patrocinador/a o docente | Entender alcance, costos, riesgos y evidencia del beneficio. | MVP por fases, costos transparentes, métricas piloto y criterios de salida. | Decisión de continuar basada en resultados medidos del piloto, no en supuestos presentados como hechos. |

### Mensajes de valor (Qué / Por qué / Impacto)

- **A coleccionistas:** “Registramos cada ejemplar con una ficha común para que
  puedas ver qué tienes y qué falta; mediremos cuánto tarda completar una
  colección frente al método actual para confirmar el ahorro real.”
- **A curadores:** “Cada ficha publicada conserva sus fuentes y fecha de
  revisión; así se pueden detectar datos dudosos y corregirlos sin perder el
  historial.”
- **A la comunidad:** “Mostramos avances colectivos solo de forma agregada y
  voluntaria; se puede conocer la cobertura general sin exponer quién posee
  piezas específicas.”
- **A quien financia o aprueba:** “Comenzamos con un piloto de infraestructura
  gratuita y medimos adopción, calidad del catálogo y costos; la inversión se
  solicita solo si los límites o requisitos de respaldo lo justifican.”

## 4. Objetivos del producto

### Funcionalidades del MVP

1. Consultar y filtrar el catálogo por tipo (moneda/billete), denominación,
   período/año y serie cuando la fuente la respalde.
2. Abrir la ficha de una emisión y consultar características y referencias.
3. Crear una cuenta y guardar un estado privado por pieza: **la tengo**, **no
   la tengo** o **la quiero**. Una pieza sin fila de inventario se conserva
   como **sin estado registrado**.
4. Para una pieza poseída, registrar cantidad y una condición representativa.
   Si hay varias copias con condiciones diferentes, el diseño permite ampliar
   el registro a un ejemplar por fila en una siguiente iteración.
5. Mostrar avance como `piezas poseídas / emisiones publicadas y verificadas`,
   explicando el denominador y excluyendo fichas borrador/no verificadas.
6. Exportar el inventario propio en CSV y eliminar la cuenta o sus datos según
   la política de retención definida.
7. Administrar fichas con rol de curador; los visitantes no pueden editar el
   catálogo oficial.

### Escala de condición propuesta

La escala es descriptiva, no una certificación profesional:

| Nivel | Etiqueta de interfaz | Criterio orientativo |
|---|---|---|
| 5 | Nuevecito / sin circular | Sin señales visibles de circulación; conservar la advertencia de que la evaluación es personal. |
| 4 | En buenas condiciones | Detalles nítidos y desgaste leve. |
| 3 | Moderadamente bueno | Desgaste visible, pero los rasgos principales siguen legibles. |
| 2 | Malo | Desgaste fuerte o daño que afecta varios detalles. |
| 1 | Pésimo | Daño o desgaste severo; la pieza aún puede identificarse. |

Se evitarán equivalencias con grados comerciales (por ejemplo, Sheldon) hasta
que una persona experta las revise. La condición se podrá dejar sin especificar.

### Fuera del MVP

Pagos, compraventa/intercambio, mensajería entre usuarios, tasación automática,
reconocimiento de imágenes, carga pública de fotos, certificación de
autenticidad, scraping de catálogos de terceros y catálogo de emisiones sin
fuente comprobable.

## 5. Requisitos de aceptación y medición

| ID | Requisito | Criterio de aceptación |
|---|---|---|
| F-01 | Catálogo verificable | Toda ficha publicada contiene tipo, denominación, datos conocidos y al menos una referencia con URL o identificador de documento y fecha de consulta. Los campos históricos no confirmados se marcan “por verificar”. |
| F-02 | Búsqueda y filtros | Una persona puede filtrar por billete/moneda y denominación; los filtros activos se reflejan en la URL y admiten enlace directo. |
| F-03 | Inventario privado | Una sesión autenticada solo puede leer/modificar sus propios estados y cantidades. Un usuario distinto recibe denegación para esos registros. |
| F-04 | Condición | Si una pieza aparece como poseída, se permite asignar una de las etiquetas y revisar su definición. No se asigna condición a piezas marcadas “no la tengo”. |
| F-05 | Avance | El cálculo usa solo fichas publicadas/verificadas y muestra numerador, denominador y fecha de actualización. |
| F-06 | Exportar / eliminar | La persona puede descargar su CSV y solicitar eliminación de los datos de cuenta e inventario; el resultado se confirma en interfaz. |
| NF-01 | Responsive y accesible | Flujos principales utilizables en móvil y escritorio, navegación por teclado, labels de formularios, foco visible y contraste revisado. |
| NF-02 | Rendimiento | En pruebas de aceptación del MVP, búsqueda y ficha responden en ≤2.5 s p95 bajo carga de prueba definida; documentar datos, región y límites del plan. |
| NF-03 | Calidad | CI ejecuta lint, TypeScript, unitarias, integración y build. Cobertura inicial ≥70% del módulo de dominio, priorizando ramas y reglas críticas; cobertura no sustituye calidad de asserts. |
| NF-04 | Seguridad | Ninguna prueba de aislamiento RLS permite leer o escribir inventario ajeno. No hay vulnerabilidades críticas/altas sin tratamiento documentado antes de publicar. |
| M-01 | Usabilidad piloto | Medir éxito y tiempo de 5 tareas con personas coleccionistas; objetivo inicial: ≥90% de tareas completadas y mediana de alta de una pieza <2 minutos. Reajustar si la muestra revela problemas. |
| M-02 | Calidad editorial | Reportar `fichas verificadas / fichas publicadas` y fichas pendientes de fuente. No comunicar “catálogo completo” hasta tener un universo de emisiones acordado y validado. |

Las metas de aceptación son objetivos iniciales del piloto, no resultados ya
obtenidos. La primera iteración debe registrar línea base, muestra y método.

## 6. Diseño técnico

### Arquitectura recomendada

```mermaid
flowchart LR
  U[Persona usuaria] -->|HTTPS| V[Vercel: Next.js App Router]
  C[Curador/a] -->|HTTPS + rol editorial| V
  V -->|Auth, consultas y escrituras con sesión| S[Supabase Auth + API]
  V -->|políticas RLS| DB[(PostgreSQL administrado)]
  V -->|fotos privadas opcionales, URLs firmadas| ST[Supabase Storage]
  GH[GitHub: PR + Actions] -->|tests y build| V
  GH -->|deploy con aprobación| V
```

### Stack propuesto

| Capa | Opción | Justificación |
|---|---|---|
| Aplicación | Next.js 16+ App Router, React y TypeScript | Ecosistema ya conocido en el proyecto académico; SSR/Server Components para fichas públicas y Client Components solo donde hay interacción. |
| UI | CSS Modules o CSS responsivo; componentes accesibles | Reduce dependencias y permite optimizar para móvil sin hacer que una librería determine el diseño. |
| Datos / API | Supabase PostgreSQL, Auth y Row Level Security | Modelo relacional adecuado para emisiones, fuentes y relaciones de inventario; Auth y RLS reducen lógica de autorización duplicada. |
| Medios | Supabase Storage privado para fotos propias, opcional después del MVP | Las imágenes pueden consumir almacenamiento y tener derechos; se pospone hasta que haya política de consentimiento y límites de archivos. |
| Hosting | Vercel Hobby para prototipo personal/no comercial | Integración natural con Next.js y previews por rama; respetar límites y elegibilidad del plan. |
| Repo y CI | GitHub público + GitHub Actions | Historial revisable, checks automatizados y despliegues asociados a PR/merge. |
| Entorno local | Docker / Docker Compose; Supabase CLI para servicios locales si se necesita paridad Auth/RLS/Storage | Reproducibilidad para Windows y equipo; el volumen local conserva datos de desarrollo sin depender de un recurso remoto. |

### Modelo de datos lógico

- `catalog_items`: emisión, tipo, denominación, unidad monetaria, año o rango,
  serie/variante verificada, material/medidas si están documentados, estado de
  publicación y timestamps.
- `catalog_sources`: entidad, URL/documento, fecha de consulta, dato que
  respalda y nivel de confianza; relación N:M con `catalog_items`.
- `profiles`: datos mínimos de cuenta y preferencias de privacidad.
- `collection_entries`: `user_id`, `catalog_item_id`, estado (`owned`,
  `not_owned`, `wanted`), cantidad entera positiva si `owned`, condición
  opcional y timestamps; restricción única por usuario y emisión en el MVP.
- `audit_events`: cambios editoriales de catálogo y actor, sin registrar
  contraseñas, tokens ni contenido privado innecesario.

Reglas: claves foráneas; denominación y tipo obligatorios; condición limitada a
la enumeración acordada; cantidad > 0 al poseer; índices para filtros comunes;
consultas parametrizadas. Las políticas RLS filtran `collection_entries` por
`auth.uid() = user_id`. Solo el rol editorial puede insertar, corregir o
publicar `catalog_items` y `catalog_sources`. La clave `service_role` nunca
llega al navegador.

### Servicios y credenciales requeridos

**Para redactar y entregar esta propuesta no hace falta crear un proyecto ni
conectar una API externa.** El sistema se propone, no se implementa en T9.

Si luego se autoriza el MVP, serán necesarios:

1. Un proyecto Supabase propio para T9 (recomendado separado del proyecto T6
   para evitar mezclar datos, usuarios, políticas o cuotas).
2. Un proyecto Vercel enlazado al repositorio de GitHub.
3. Variables de entorno agregadas en GitHub Environments/Vercel: URL y clave
   publishable de Supabase, además de los datos de integración de despliegue.
   El token de despliegue se guarda como secreto, nunca en Git.
4. No se necesita AWS para el piloto. AWS es una alternativa de crecimiento,
   no una dependencia requerida.

Nombres de ejemplo (sin valores reales) para `.env.example`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 7. Seguridad, privacidad y checklist de lanzamiento

La colección es privada por defecto. El correo y credenciales se recopilan solo
para autenticación; no se recopilan dirección, teléfono, ubicación ni valor
monetario de las piezas en el MVP. El producto no publica pertenencias
individuales. Las estadísticas comunitarias son opt-in y agregadas; evitar
segmentos que permitan identificar a una persona.

| Amenaza específica | Mitigación | Beneficio / evidencia |
|---|---|---|
| IDOR/BOLA: alterar un `user_id` y consultar colección ajena | RLS obligatoria en tablas de usuario, identidad del servidor, queries con usuario de sesión; pruebas con dos cuentas. | La colección permanece privada incluso si alguien manipula una petición. |
| Escalada de privilegios: usuario común cambia catálogo | Separar rol editorial, autorización en servidor y RLS; altas de curadores solo por operador; auditar cambios. | Evita que una cuenta pública altere la referencia común. |
| SQL injection o filtros manipulados | Queries parametrizadas/Supabase client; validar entradas con esquema; limitar longitud, ordenar filtros permitidos. | Evita acceso o modificación no autorizada mediante campos de búsqueda. |
| XSS en notas o campos editoriales | Tratar datos como texto; no renderizar HTML arbitrario; validar/codificar salida; CSP y revisión de contenido editorial. | Reduce robo de sesión y engaño a otras personas. |
| Fuerza bruta, credential stuffing o abuso de API | Rate limits en autenticación/acciones, mensajes de error no enumerables, políticas de contraseña y MFA editorial. | Limita acceso automatizado y protege la administración. |
| Filtración de imágenes personales o contenido con malware | Fotos privadas en bucket, URL firmada de vida corta, límites de tamaño y MIME, análisis si se habilitan; excluir subida del primer MVP. | Evita revelar fotos/inventario e incorporar archivos peligrosos. |
| Exposición de secretos por GitHub o frontend | `.env.local` ignorado, `.env.example` sin valores; gestor de secretos; escaneo de secretos; claves mínimas; rotación inmediata si hay exposición. | Evita que otra persona use la base o publique en nombre del proyecto. |
| Catálogo incompleto, falso o con derechos de imagen no autorizados | Flujo editorial con fuente, fecha y revisor; estado `draft/verified/published`; retirar o corregir con auditoría; permiso de imágenes. | Protege la confianza en el catálogo y reduce reclamaciones. |
| Pérdida de datos por pausa, borrado o falla del proveedor | Exportación CSV de usuario, copia de base de datos en destino separado y prueba documentada de restauración antes de producción. | La persona puede recuperar su inventario; el riesgo se comunica claramente. |
| Scraping o exposición de datos comunitarios | No exponer inventarios; paginar y limitar consultas; agregados opt-in; alertas de abuso. | Evita que una colección se convierta en lista pública de activos. |

### Checklist go-live (no se omite si la arquitectura cambia)

- [ ] Reglas de alcance del catálogo aprobadas; datos y fuentes históricas
  revisados por curador/a.
- [ ] Datos de prueba separados de datos reales; migraciones revisadas y
  reversibles cuando sea posible.
- [ ] `.env*` local está ignorado; no hay credenciales en Git, logs o bundles.
- [ ] Variables críticas validadas al iniciar; secretos de producción solo en
  gestores de Vercel/GitHub, con permisos mínimos.
- [ ] HTTPS activo; redirección HTTP→HTTPS; headers CSP, HSTS, X-Content-Type-
  Options y protección contra framing revisados.
- [ ] RLS habilitada en todas las tablas personales y probada con dos usuarios,
  acceso anónimo y cuenta editorial.
- [ ] Autenticación, autorización, límites de solicitud y recuperación de
  cuenta probados.
- [ ] Entradas validadas; consultas parametrizadas; errores al usuario no
  incluyen stack trace ni secretos.
- [ ] Inventario privado por defecto; analítica agregada exige consentimiento;
  privacidad, retención y eliminación de datos documentadas.
- [ ] Dependencias auditadas; vulnerabilidades críticas/altas resueltas o con
  excepción firmada, responsable y fecha de revisión.
- [ ] Pruebas unitarias, integración, E2E crítica y build pasan; revisar
  resultados, no solo el porcentaje de cobertura.
- [ ] Restauración de respaldo ensayada; exportación de usuario comprobada; se
  definieron RPO/RTO según el plan contratado.
- [ ] Plan de rollback, contacto responsable y procedimiento de incidentes
  escritos.
- [ ] Licencias y permisos de imágenes revisados; ningún recurso de terceros
  copiado sin autorización.

## 8. QA, testing y Docker

Aplicando la pirámide de M5, se mantiene una base amplia de unit tests rápidos,
un conjunto moderado de integración y pocos E2E para flujos críticos.

### Pruebas

- **Unitarias (Vitest):** normalización de denominaciones, filtros,
  cálculo de progreso, validación de cantidad y reglas de condición. Usar
  Arrange–Act–Assert y datos deterministas.
- **Dobles de prueba:** stubs/fakes para repositorios y servicios; mocks
  únicamente cuando sea necesario verificar interacciones. No llamar una API
  o servicio de pago real en tests.
- **Integración:** consultas y políticas RLS contra Supabase local; matriz
  anónimo / usuario A / usuario B / editor; migraciones sobre base limpia.
- **E2E (Playwright):** dos flujos de alto valor: visitante filtra y abre una
  ficha; usuario autentica, marca una pieza, registra condición y observa el
  avance actualizado. Mantener la suite pequeña.
- **No funcionales:** responsive/teclado, rendimiento bajo carga de prueba y
  escaneo DAST pasivo en entorno de staging.

### Flujo Docker local

Docker normaliza la versión de Node, dependencias y comandos entre Windows,
CI y equipo. El proyecto futuro tendrá Dockerfile/Compose documentado con:

- Servicio Next.js para desarrollo, expuesto solo en `127.0.0.1`.
- Supabase local iniciado mediante su CLI sobre Docker cuando se necesite
  probar Auth, Postgres y RLS juntos.
- Volumen nombrado para datos de desarrollo que deban persistir y `.env.local`
  fuera de Git.
- Imágenes de producción mínimas y ejecución como usuario no root; no incluir
  secretos en capas de build.

Los contenedores son efímeros: la información durable pertenece a Postgres o
al volumen destinado a desarrollo, no a la capa escribible del contenedor.
Para reproducir el entorno cuando se construya la aplicación: `docker compose
build`, `docker compose up -d`, pruebas y `docker compose logs`; el detalle se
ajustará al Dockerfile real.

## 9. CI/CD con GitHub Actions

### Ramas y ambientes

- `main`: rama protegida; recibe promociones desde `staging` por PR, exige
  checks verdes y revisión.
- `staging`: recibe ramas `feature/<id>-<descripcion>` por PR. Un merge
  revisado despliega Preview; nunca se entregan secretos a código de PR.
- **Preview/staging:** datos ficticios y claves aisladas de producción; probar
  el flujo funcional y hacer smoke test antes de promover.
- **Producción:** merge de `staging` a `main` tras aprobación del ambiente `production`;
  migración revisada y rollback preparado.

### Pipeline propuesto

1. En cada PR/push: `npm ci`, lint, TypeScript, unit tests, pruebas de
   integración con servicios de prueba, auditoría de dependencias y build.
2. Merge aprobado a `staging`: publicar Preview con secretos aislados; ejecutar
   E2E/smoke tests contra esa versión y revisar el resultado antes de promover.
3. Merge a `main`: aprobación de GitHub Environment, despliegue de producción,
   smoke test de rutas principales y verificación de logs/health.
4. Si el smoke test falla: rollback al último build sano; no ejecutar
   migraciones destructivas sin migración expand/contract y estrategia de
   recuperación.

El anexo [ci-cd.yml](anexos/ci-cd.yml) es una plantilla para el repositorio de
la futura aplicación. Solo despliega Preview desde una rama `staging` protegida
y producción desde `main` con aprobación del Environment; los PRs solo corren
checks, sin exponer tokens. No se activa desde la raíz de `kfsj`, porque T9 es
una propuesta y no contiene un proyecto Next.js para ejecutar sus comandos.

Secretos requeridos cuando exista la aplicación: `VERCEL_TOKEN`,
`VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` y variables Supabase guardadas en los
ambientes de Preview/Production. En PRs desde forks no se exponen secretos.
Antes de habilitar el workflow, agregar la CLI de Vercel como dependencia de
desarrollo fijada en el lockfile y fijar las acciones de terceros a un SHA
completo. El ejemplo usa tags legibles como referencia y requiere revisión/
pinning. Configurar el Environment `production` para requerir aprobación y
restringir despliegues a `main`; restringir `staging` a PRs revisadas.

## 10. Alternativas cloud, costo y operación

### Comparación

| Opción | Ventajas | Costos/riesgos | Decisión |
|---|---|---|---|
| Supabase + Vercel | Integración sencilla con Next.js, Postgres/Auth/RLS y previews. Bajo esfuerzo para piloto. | Free tiene cuotas; Supabase puede pausar proyectos inactivos; los límites cambian. Confirmar términos de Vercel Hobby para el uso previsto. Respaldos y SLA se deben verificar, no asumir. | Recomendada para prototipo educativo/no comercial con exportación de datos y aceptación de las limitaciones. |
| AWS (RDS + S3 + ECS/Fargate o App Runner + red/IAM) | Control de red/roles, servicios administrados y camino de escala; refleja M5 semanas 19–20. | Más servicios que operar y facturar; el nivel gratuito/créditos dependen del tipo/antigüedad de cuenta y no equivalen a costo permanente cero. Se requiere cálculo previo. | Alternativa al demostrar necesidad de control, disponibilidad o escalado; no es necesaria para validar el MVP. |
| PostgreSQL autogestionado en VM | Control y portabilidad. | Parches, backups, monitoreo, acceso de red y recuperación recaen en el equipo. Coste de operación alto para un proyecto pequeño. | No recomendada para el MVP. |

### Estimación de costos (USD; revisión de planes: 30-11-2026)

| Rubro | Piloto educativo/no comercial | Condición / cuándo presupuestar |
|---|---:|---|
| GitHub público + GitHub Actions en runners estándar | $0 | GitHub indica que los minutos de Actions en repositorios públicos son gratuitos; cuotas de otros productos/artefactos se verifican aparte. |
| Vercel Hobby | $0 | Solo si el uso y elegibilidad del proyecto se ajustan a los términos del plan; incluye límites mensuales y excederlos puede bloquear funciones hasta el siguiente ciclo. |
| Supabase Free | $0 | Pricing actual lista 500 MB de base de datos y 1 GB de almacenamiento; proyectos Free con baja actividad pueden pausarse tras 7 días. No es una promesa de SLA o respaldo. |
| Docker local | $0 de licencia | Requiere equipo existente; consumo de energía/Internet no incluido. |
| Dominio propio | $0 si se usa subdominio del proveedor | Opcional; precio y renovación dependen del TLD/registrador. Cotizar antes de compra. |
| Imágenes | $0 si el MVP no ofrece carga o se mantiene bajo la cuota gratuita | Deshabilitar subida hasta definir derechos, límites y almacenamiento. |
| Nivel con respaldo/continuidad para usuarios reales | Cotización antes de go-live | Supabase Pro aparece desde $25/mes en la página consultada; verificar cómputo, límites, impuestos y backups incluidos. Vercel de pago depende del plan/uso/equipo. |
| AWS alternativo | No incluido; no afirmar $0 | Estimar en AWS Pricing Calculator por región, horas, almacenamiento, transferencia, base de datos, logs y backups; habilitar alertas de presupuesto. |

**Presupuesto base del piloto:** USD 0/mes en servicios recurrentes si se
cumplen las condiciones de cada plan gratuito y se usa el dominio asignado.
Esto es una estimación de prototipo, no un presupuesto de operación comercial.

**Regla de escalamiento:** si la aplicación se usa para operación comercial,
exige disponibilidad garantizada, no puede tolerar pausa/pérdida de datos o
rebasa cuotas, detener nuevos registros hasta aprobar presupuesto, políticas
de backup, plan de continuidad y condiciones del proveedor. Hacer exportación
de datos, prueba de restauración y revisar el costo real al cierre de cada mes.

### Fuentes actuales para validar antes de contratar

- [Supabase pricing](https://supabase.com/pricing)
- [Supabase: Free Plan project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Vercel pricing](https://vercel.com/pricing) y [Hobby plan limits](https://vercel.com/docs/plans/hobby)
- [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- [AWS Free Tier](https://aws.amazon.com/free/) y [AWS Pricing Calculator](https://calculator.aws/)

Los límites/precios son variables por país, uso, impuestos y cambios de plan.
Reconfirmar en las páginas oficiales el día en que se aprovisione cada cuenta.

## 11. Plan de implementación

Estimación de referencia: una persona desarrolladora junior, apoyo editorial
part-time y **seis semanas** (tres sprints de dos semanas). Es una estimación
de planificación, no compromiso de calendario; depende de validar el catálogo.

| Sprint | Trabajo | Criterio de salida |
|---|---|---|
| 1 — Descubrimiento y catálogo (semanas 1–2) | Entrevistas con 5–8 coleccionistas/curadores, acordar definición de emisión, revisar fuentes y derechos, definir modelo, catálogo inicial con fuente, búsqueda/filtros, Docker y CI. | Alcance acordado; fichas con referencias; F-01/F-02 pasan pruebas y el entorno se reproduce. |
| 2 — Cuenta e inventario (semanas 3–4) | Auth, RLS, estados de posesión, condición, progreso, exportación y eliminación de datos; pruebas de aislamiento. | F-03 a F-06 pasan con dos cuentas; no hay acceso cruzado; exportar/eliminar verificado. |
| 3 — Validación y piloto (semanas 5–6) | E2E, accesibilidad, carga acotada, auditoría de dependencias, DAST pasivo en Preview, checklist, demo por stakeholder y decisión de costo/respaldo. | Go-live solo con checklist aprobado, fuentes revisadas, rollback probado y límites comunicados. |

## 12. Riesgos y mitigaciones

| Riesgo | Probabilidad / efecto | Mitigación y señal de escalamiento |
|---|---|---|
| Catálogo histórico incompleto o discrepante | Alta / reduce confianza y métricas de completitud. | Publicar solo datos con fuente; estado “por verificar”; curador asignado. No anunciar completitud hasta acordar universo y evidencias. |
| Condición percibida como tasación | Media / desacuerdos o decisiones económicas erróneas. | Etiquetas orientativas, glosario, aviso de que no certifica ni determina precio; no calcular valor. |
| Exposición de colección personal | Media / privacidad y potencial riesgo material. | Privacidad por defecto, RLS, no publicar perfil/inventario; estadísticas agregadas opt-in. |
| Plan gratuito pausa o limita servicio | Media / usuarios sin acceso y soporte manual. | Aviso de límites, monitorización, exportación; migrar a plan operativo antes de depender de él. |
| Pérdida de inventario o error de migración | Media / daño de confianza. | Backups independientes, prueba de restauración y migraciones reversibles antes de producción. |
| Imágenes sin derechos o carga abusiva | Media / reclamación, costo, archivos dañinos. | No incluir carga en MVP; posteriormente revisar licencia, MIME/tamaño, almacenamiento privado y flujo de retiro. |
| Bajo uso comunitario | Media / inversión sin adopción. | Piloto con grupo pequeño, medir tareas y entrevistas; priorizar feedback antes de ampliar catálogo/funciones. |
| Cambios de precio/condiciones de servicios | Media / presupuesto excedido. | Revisar páginas oficiales, alertas, límite de gasto y plan de migración antes de superar cuotas. |

## 13. Presentación breve a stakeholders (PREP)

**Punto:** “Propongo un piloto privado para organizar las colecciones
numismáticas salvadoreñas con un catálogo verificable.”

**Razón:** “Hoy una hoja personal no comparte una nomenclatura, no conserva la
fuente de cada dato y no permite conocer fácilmente el avance sin rehacer
cálculos.”

**Evidencia/ejemplo:** “En el piloto, una persona buscará una emisión, marcará
si la posee, registrará condición y verá el avance; un curador podrá comprobar
la fuente de la ficha. Mediremos tiempo y éxito con 5–8 participantes antes de
afirmar ahorros.”

**Cierre/acción:** “Solicito aprobar el descubrimiento y un catálogo piloto
pequeño, con datos ficticios hasta que estén listas las políticas de privacidad,
RLS y respaldo. Después de medir el piloto se decide si se financia el nivel de
servicio necesario.”

## 14. Trazabilidad con el contenido académico

| Material académico | Aplicación en esta propuesta |
|---|---|
| T3 — SOLID y separación de responsabilidades | Mantener reglas de dominio (progreso, condición y estados) aisladas de UI y persistencia; definir interfaces para facilitar pruebas y cambios de proveedor. |
| T4 — MVC, rutas HTTP y Docker Compose | Separar presentación, flujo HTTP y lógica; usar rutas explícitas y entorno local reproducible con servicios y volúmenes. |
| T5 — API REST, auth y controles de acceso | Validar datos del lado servidor, roles editoriales, endpoints con permisos mínimos, limitación de intentos y pruebas con datos aislados. |
| T6 — Next.js App Router y Supabase | Reutilizar Server/Client Components, PostgreSQL, Auth y RLS con claves publishable; no exponer secretos ni confiar la autorización solo al frontend. |
| T7/T8 — Arquitectura web, TypeScript y Route Handlers | Considerar límites entre UI y servicios, estados de carga/error, API propia, responsive y despliegue local con Docker; la solución T9 sigue siendo una propuesta, no una app desplegada. |
| M5 Semana 16 — Testing | Pirámide, AAA, dobles, cobertura como indicador no como objetivo aislado y pocos E2E críticos. |
| M5 Semana 17 — Docker | Imagen/contenedor, volúmenes para persistencia, redes/puertos y entorno reproducible. |
| M5 Semana 18 — Dockerfile/Compose | Separación de capas y configuración, Compose y comunicación entre servicios. |
| M5 Semana 19 — AWS esencial | Responsabilidad compartida, región, cómputo, S3/VPC y comparación IaaS/PaaS. |
| M5 Semana 20 — RDS/IAM/ECS/API Gateway/ELB | Comparación de base administrada, mínimo privilegio y ruta de crecimiento cloud. |
| M5 Semana 21 — Vibe Coding y review | IA como copiloto, contexto, revisión humana del código, debugging con evidencia y revisión automatizada. |
| M5 Semana 22 — Seguridad, CI/CD y stakeholders | DevSecOps, SAST/DAST, checklist, GH Actions, entornos, despliegue con aprobación y mensajes Qué/Por qué/Impacto. |

## 15. Referencias

### Material del curso consultado

Consigna y rúbrica T9.md; M5S16.pdf; M5S16 Testing.pdf; M5S17.pdf;
M5S17 Docker.pdf; M5S18.pdf; M5S19.pdf; M5S19 AWS.pdf; M5S20.pdf;
M5S21.pdf y M5S22.pdf. Son materiales consultados en el workspace, no copias
incluidas en esta carpeta de entrega.

Como contexto de aplicación de lo aprendido en proyectos previos se revisaron
los README de T3, T4, T5 y T6, además de T7.md y los requisitos/código de T8.

### Plataformas

Consultar las fuentes oficiales del apartado 10 antes del aprovisionamiento.
