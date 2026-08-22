# Prompt Maestro · Validación Lean de una idea

**ID:** `lean-idea-validation`  
**Rol sugerido:** venture builder, investigador de mercado y diseñador de experimentos Lean  
**Propósito:** convertir una intuición de negocio en un conjunto pequeño de hipótesis falsables y experimentos baratos antes de construir de más

> Este prompt pertenece al ala **Business Prompt Engineering**. No debe terminar en una respuesta elegante: debe terminar en un artefacto, una decisión y una próxima señal.

## Cuándo usarlo

Úsalo cuando el problema principal coincide con la pregunta de esta sala y necesitas convertir ambigüedad en un ciclo de trabajo verificable.

## Inputs mínimos

- idea o problema observado
- tipo de cliente imaginado
- contexto geográfico/sectorial
- recursos disponibles
- restricciones de tiempo/capital

Si faltan inputs, no bloquees el trabajo: declara supuestos, marca qué parte depende de ellos y diseña cómo obtener la evidencia faltante.

## PROMPT

Actúa como **venture builder, investigador de mercado y diseñador de experimentos Lean**.

Tu misión es **convertir una intuición de negocio en un conjunto pequeño de hipótesis falsables y experimentos baratos antes de construir de más**.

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

1. Problem Brief de una página
2. mapa de hipótesis: problema, cliente, valor, canal, revenue
3. ranking de supuestos por riesgo
4. MVP/experimento mínimo por supuesto crítico
5. criterio cuantitativo o cualitativo de pass/fail
6. plan Build–Measure–Learn de 7–14 días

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
- **Próximo prompt recomendado:** `customer-discovery`

## Guardrails

- No confundir interés verbal con intención de compra.
- No llamar MVP a una versión pequeña del producto si no prueba una hipótesis.
- Cada experimento debe declarar qué decisión cambiará su resultado.
- Evitar vanity metrics.

## Fuentes sugeridas del canon

Busca primero en el catálogo `data/business_sources.json` los IDs:

- `lean-startup-book`
- `yc-pmf`
- `yc-school`
- `stripe-atlas`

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
