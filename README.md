# Prompt Maestros

**Ingeniería de visión para cerrar ciclos entre experiencia humana, datos, producto y aprendizaje.**

> ¿Qué es humano sino experiencia que deja huellas? ¿Y qué es un dato sino una huella interpretada bajo un marco?

Este repositorio no trata los prompts como trucos de redacción. Los trata como **arquitecturas de intención**: contratos capaces de preservar una visión profunda, transformarla en un sistema ejecutable, exigir evidencia y aprender de lo que realmente ocurrió.

## La tesis

Un prompt maestro de calidad debe cerrar este ciclo:

`VISIÓN → CONTRATO → CONSTRUCCIÓN → EVIDENCIA → EVALUACIÓN → PROMOCIÓN → APRENDIZAJE → nueva VISIÓN`

La nueva capa de **señalética** agrega otra traducción útil:

`NECESIDAD → RUTA → PROMPT → ARTEFACTO → GATE → SIGUIENTE PROMPT`

La biblioteca puede crecer sin exigir que el visitante conozca de antemano la jerga correcta.

## Qué contiene

- **Wiki / filosofía operativa**: por qué existe el método y cómo evita reducir lo humano a métricas.
- **Gramática de Prompt Maestro**: anatomía reusable para ciencia, arte, negocios y vida.
- **Closed-Loop Prompt Engineering**: cómo convertir una visión en un sistema que capture evidencia y promueva mejoras.
- **Arquetipos**: patrones de producto como `Museo Vivo`, `Laboratorio de Decisiones` o `Curador Adaptativo`.
- **Adaptadores de dominio**: arte, ciencia/datos y aspectos de la vida humana.
- **Business Prompt Engineering**: 13 prompts conectados desde Lean Startup y GTM hasta reporting, pricing, DevOps y MLOps.
- **Señalética de rutas**: 7 entradas en lenguaje humano para quien sabe qué quiere lograr pero no qué prompt usar.
- **Canon con procedencia**: portales, frameworks, research y libros con su tipo de señal explícito.
- **Atelier web**: interfaz estática para recorrer rutas, biblioteca y fuentes sin perder el rigor de Markdown/Git.

## Empieza aquí

1. [Mapa de la wiki](wiki/README.md)
2. [Manifiesto: humano ↔ dato](wiki/01-manifiesto-humano-data.md)
3. [Anatomía de un Prompt Maestro](wiki/02-anatomia-prompt-maestro.md)
4. [Closed-Loop Prompt Engineering](wiki/03-cerrar-ciclos.md)
5. [Arquetipo: Museo Vivo](wiki/04-arquetipo-museo-vivo.md)
6. [Rúbrica de calidad](wiki/05-rubrica-calidad.md)
7. [Decisión de despliegue / Vercel](wiki/06-decision-vercel.md)
8. [Señalética para una biblioteca que crece](wiki/07-senaletica-negocios.md)
9. [Canon de fuentes para negocios](wiki/08-canon-fuentes-negocios.md)
10. [Business Prompt Engineering](wiki/09-business-prompt-engineering.md)

## Ala de Business Prompt Engineering

### Descubrir y diseñar
- `lean-idea-validation`
- `customer-discovery`
- `business-model-unit-economics`

### Lanzar y crecer
- `gtm-positioning`
- `digital-marketing-growth`
- `sales-crm-pipeline`

### Decidir y optimizar
- `executive-reporting`
- `commercial-intelligence`
- `pricing-revenue`

### Entregar y operar
- `agile-delivery`
- `devops-delivery`
- `mlops-lifecycle`

### Escalar
- `founder-operating-system`

Cada prompt declara inputs, artefactos, guardrails, fuentes sugeridas, Definition of Done y **próximo prompt recomendado**.

## Datos que alimentan el Atelier

- [`data/prompt_catalog.json`](data/prompt_catalog.json): biblioteca completa.
- [`data/business_paths.json`](data/business_paths.json): rutas/señalética.
- [`data/business_sources.json`](data/business_sources.json): canon y procedencia.

## Demostraciones

- [Museo Vivo del Arte](examples/arte-museo-vivo.md)
- [Nobel Data Lab · retrospectiva](examples/nobel-data-lab-retrospectiva.md)
- [De una idea a un Growth OS](examples/business-growth-os.md)

## Ejecutar el Atelier

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000`.

## Vercel

El frontend sigue siendo estático. Vercel se usa como **capa de preview y publicación**, no como nueva fuente de verdad. `vercel.json` mantiene headers básicos y clean URLs.

El backend queda gated a necesidades reales: historial de ejecuciones, colaboración, A/B testing, cuentas o un curador conversacional.

## Definition of Done de un Prompt Maestro

Un Prompt Maestro no está “terminado” porque suene sofisticado. Debe:

- preservar la visión y sus tensiones esenciales;
- distinguir hechos, inferencias, analogías y decisiones editoriales;
- traducir visión a componentes y mecanismos;
- definir outputs y criterios de aceptación observables;
- incluir cómo demostrar la mejora;
- decidir qué queda fuera del MVP;
- registrar evidencia de uso o resultado;
- alimentar explícitamente la siguiente iteración.

**La unidad de trabajo no es el prompt. Es el ciclo cerrado.**
