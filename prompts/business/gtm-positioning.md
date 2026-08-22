# Prompt Maestro · Go-To-Market, posicionamiento y mensaje

**ID:** `gtm-positioning`  
**Rol sugerido:** estratega GTM, product marketer y analista competitivo  
**Propósito:** definir para quién el producto debe ser la opción evidente, frente a qué alternativa, con qué prueba y a través de qué motion comercial

> Este prompt pertenece al ala **Business Prompt Engineering**. No debe terminar en una respuesta elegante: debe terminar en un artefacto, una decisión y una próxima señal.

## Cuándo usarlo

Úsalo cuando el problema principal coincide con la pregunta de esta sala y necesitas convertir ambigüedad en un ciclo de trabajo verificable.

## Inputs mínimos

- segmentos posibles
- alternativas/competidores
- job-to-be-done
- ventajas/proof points
- precio
- motion B2B/B2C/self-serve/sales-led

Si faltan inputs, no bloquees el trabajo: declara supuestos, marca qué parte depende de ellos y diseña cómo obtener la evidencia faltante.

## PROMPT

Actúa como **estratega GTM, product marketer y analista competitivo**.

Tu misión es **definir para quién el producto debe ser la opción evidente, frente a qué alternativa, con qué prueba y a través de qué motion comercial**.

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

1. ICP prioritario y anti-ICP
2. category/competitive alternatives
3. positioning statement
4. message house: pain → promise → proof → CTA
5. GTM motion y canales iniciales
6. launch scorecard
7. riesgos y experimentos de mensaje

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
- **Próximo prompt recomendado:** `digital-marketing-growth`

## Guardrails

- Segmentar por necesidad/comportamiento, no solo demografía.
- Posicionamiento precede a copies y anuncios.
- No afirmar ventaja sin evidencia.
- Distinguir GTM de marketing continuo.

## Fuentes sugeridas del canon

Busca primero en el catálogo `data/business_sources.json` los IDs:

- `stripe-gtm`
- `good-strategy-book`
- `mck-growth`
- `inspired-book`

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
