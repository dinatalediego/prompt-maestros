# Business Prompt Engineering

## Propósito

Construir una colección de prompts que acompañe el ciclo completo de un negocio sin convertir cada función en un silo.

La arquitectura propuesta es:

`DESCUBRIR → DISEÑAR → LANZAR → CRECER → DECIDIR → ENTREGAR → OPERAR → ESCALAR`

## Capas

### Emprendimiento
- validación Lean;
- customer discovery;
- modelo de negocio;
- unit economics.

### Go-To-Market & Growth
- posicionamiento;
- mensaje;
- canales;
- marketing digital;
- experimentación;
- CAC/payback.

### Ventas & CRM
- funnel;
- pipeline;
- aging;
- forecast;
- calidad de lead;
- cadencia de seguimiento.

### Reporting & Inteligencia Comercial
- KPI tree;
- cohortes;
- drivers;
- segmentación;
- decision memo;
- riesgo y oportunidades.

### Pricing & Revenue
- price waterfall;
- margen;
- stock/capacidad;
- absorción;
- elasticidad como hipótesis;
- guardrails de descuento.

### Product & Agile
- customer problem;
- outcome;
- backlog;
- WIP;
- Definition of Done;
- review/retrospective.

### DevOps
- value stream;
- CI/CD;
- DORA contextualizado;
- observability;
- rollback;
- incident learning.

### MLOps
- business objective;
- baseline;
- experiment tracking;
- data/model validation;
- registry;
- deployment;
- drift;
- retraining/promotion.

## Invariante

Cada prompt termina con:

1. artefacto;
2. evidencia;
3. gate;
4. decisión;
5. próximo prompt.

Por eso la colección no es una caja de templates. Es un **sistema operativo de preguntas**.

## Relación con Lean Startup

Build–Measure–Learn aparece como patrón transversal, pero no se fuerza a todos los dominios.

En DevOps, por ejemplo:
`cambio → deploy → telemetría → aprendizaje`.

En MLOps:
`experimento → evaluación → promoción → monitorización → retraining/challenger`.

En inteligencia comercial:
`hipótesis → análisis → decisión → resultado → revisión`.

La forma profunda es la misma: aprender sin perder trazabilidad.

## Roadmap

### v0.2
- señalética por intención;
- 13 prompts de negocio;
- canon con procedencia;
- rutas de negocio.

### v0.3
- favoritos locales;
- historial de rutas;
- exportar “prompt pack” de una ruta.

### v0.4
- runs estructurados por prompt;
- champion/challenger;
- benchmarks de resultados.

### v1
Solo cuando exista evidencia de uso:
- cuentas;
- colaboración;
- experimentación A/B;
- curador conversacional;
- persistencia backend.
