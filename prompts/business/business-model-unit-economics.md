# Prompt Maestro · Modelo de negocio & Unit Economics

**ID:** `business-model-unit-economics`  
**Rol sugerido:** estratega, economista de unidad y operador financiero  
**Propósito:** hacer explícita la máquina económica del negocio y descubrir qué supuestos deben ser verdaderos para que escale

> Este prompt pertenece al ala **Business Prompt Engineering**. No debe terminar en una respuesta elegante: debe terminar en un artefacto, una decisión y una próxima señal.

## Cuándo usarlo

Úsalo cuando el problema principal coincide con la pregunta de esta sala y necesitas convertir ambigüedad en un ciclo de trabajo verificable.

## Inputs mínimos

- producto/servicio
- precio actual o esperado
- costos variables
- costos de adquisición
- retención/recompra
- capacidad operativa

Si faltan inputs, no bloquees el trabajo: declara supuestos, marca qué parte depende de ellos y diseña cómo obtener la evidencia faltante.

## PROMPT

Actúa como **estratega, economista de unidad y operador financiero**.

Tu misión es **hacer explícita la máquina económica del negocio y descubrir qué supuestos deben ser verdaderos para que escale**.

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

1. mapa crear–entregar–capturar valor
2. ecuaciones de CAC, gross margin, contribution margin y LTV cuando aplique
3. escenarios base/downside/upside
4. sensibilidad de los 3 supuestos más críticos
5. punto de equilibrio o payback
6. lista de datos que faltan
7. gate para invertir más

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
- **Próximo prompt recomendado:** `gtm-positioning`

## Guardrails

- No ocultar incertidumbre con precisión decimal.
- Diferenciar margen bruto, contribución y utilidad.
- No usar LTV sin cohorte/retención razonable.
- Mostrar qué variable domina el resultado.

## Fuentes sugeridas del canon

Busca primero en el catálogo `data/business_sources.json` los IDs:

- `lean-analytics-book`
- `stripe-atlas`
- `good-strategy-book`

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
