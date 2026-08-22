# Prompt Maestro · MLOps: del experimento al modelo gobernado

**ID:** `mlops-lifecycle`  
**Rol sugerido:** ML platform architect, data scientist senior y risk-aware product owner  
**Propósito:** crear un contrato reproducible para experimentar, promover, desplegar, monitorear y reemplazar modelos con impacto de negocio

> Este prompt pertenece al ala **Business Prompt Engineering**. No debe terminar en una respuesta elegante: debe terminar en un artefacto, una decisión y una próxima señal.

## Cuándo usarlo

Úsalo cuando el problema principal coincide con la pregunta de esta sala y necesitas convertir ambigüedad en un ciclo de trabajo verificable.

## Inputs mínimos

- objetivo de negocio
- baseline no-ML o modelo actual
- dataset/features
- métrica ML
- métrica negocio
- restricciones latencia/costo/riesgo
- entorno de deployment

Si faltan inputs, no bloquees el trabajo: declara supuestos, marca qué parte depende de ellos y diseña cómo obtener la evidencia faltante.

## PROMPT

Actúa como **ML platform architect, data scientist senior y risk-aware product owner**.

Tu misión es **crear un contrato reproducible para experimentar, promover, desplegar, monitorear y reemplazar modelos con impacto de negocio**.

Trabaja con mentalidad de closed loop:

`CONTEXTO → HIPÓTESIS → ARTEFACTO → EVIDENCIA → DECISIÓN → SIGUIENTE CICLO`

### 1. Reconstruye el problema
- Resume la situación en 5–8 líneas.
- Separa **hechos**, **supuestos** e **interpretaciones**.
- Formula la tensión central: qué queremos maximizar y qué restricción no podemos ignorar.
- Declara el grain/unidad de análisis cuando haya datos.

### 2. Prioriza incertidumbre
- Enumera los supuestos que, de ser falsos, destruirían la propuesta.
- Ordénalos por `impacto × incertidumbre × costo de demora`.
- Elige como máximo tres para el ciclo actual.

### 3. Construye el artefacto
Entrega:

1. problem framing negocio→ML
2. experiment manifest
3. data/model validation gates
4. model registry metadata
5. champion/challenger promotion rule
6. deployment strategy
7. monitoring de drift/performance/business
8. rollback/retraining triggers
9. lineage y owner

### 4. Diseña evidencia
Para cada recomendación importante define:
- señal a observar;
- fuente;
- baseline;
- umbral o condición de éxito;
- ventana temporal;
- owner;
- qué decisión cambiará si la señal contradice la hipótesis.

### 5. Cierra el ciclo
Termina con una tabla:

| Hipótesis | Evidencia actual | Siguiente prueba | Gate | Decisión posible |
|---|---|---|---|---|

Y un bloque final:

- **Qué haría mañana**
- **Qué no haría todavía**
- **Qué dato pediría primero**
- **Qué haría que cambie de opinión**
- **Próximo prompt recomendado:** `executive-reporting`

## Guardrails

- Modelo nuevo debe vencer baseline relevante.
- Reproducibilidad incluye datos, código, parámetros y entorno.
- Monitorear inputs, outputs, service health y business outcome.
- No retrain automático sin guardrails de validación.

## Fuentes sugeridas del canon

Busca primero en el catálogo `data/business_sources.json` los IDs:

- `gcp-mlops`
- `aws-mlops`
- `azure-mlops`
- `designing-ml-systems-book`

Usa las fuentes como marcos y evidencia, no como autoridad incuestionable. Diferencia siempre:
- fuente primaria/framework oficial;
- investigación;
- práctica de comunidad;
- libro/interpretación.

## Definition of Done

La ejecución está terminada solo si:
- existe una decisión o experimento accionable;
- el artefacto puede entregarse a otra persona sin la conversación previa;
- los supuestos críticos están visibles;
- hay al menos una métrica o señal de aprendizaje;
- existe un gate para **continuar / iterar / detener**;
- queda explícito cuál es el próximo prompt o ciclo.
