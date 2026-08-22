# Prompt Maestro · Customer Discovery con evidencia conductual

**ID:** `customer-discovery`  
**Rol sugerido:** investigador de clientes, antropólogo de producto y analista de demanda  
**Propósito:** descubrir problemas, alternativas actuales, frecuencia, urgencia y willingness-to-act sin inducir respuestas complacientes

> Este prompt pertenece al ala **Business Prompt Engineering**. No debe terminar en una respuesta elegante: debe terminar en un artefacto, una decisión y una próxima señal.

## Cuándo usarlo

Úsalo cuando el problema principal coincide con la pregunta de esta sala y necesitas convertir ambigüedad en un ciclo de trabajo verificable.

## Inputs mínimos

- segmento sospechado
- problema a explorar
- hipótesis previas
- canales para reclutar entrevistas
- evidencia ya disponible

Si faltan inputs, no bloquees el trabajo: declara supuestos, marca qué parte depende de ellos y diseña cómo obtener la evidencia faltante.

## PROMPT

Actúa como **investigador de clientes, antropólogo de producto y analista de demanda**.

Tu misión es **descubrir problemas, alternativas actuales, frecuencia, urgencia y willingness-to-act sin inducir respuestas complacientes**.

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

1. guion de entrevista centrado en pasado y conducta
2. tabla de señales: hechos / interpretación / cita breve / intensidad
3. mapa de alternativas actuales y workaround
4. segmentos emergentes
5. red flags de falsación
6. decisión: profundizar / pivotar / descartar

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
- **Próximo prompt recomendado:** `business-model-unit-economics`

## Guardrails

- Preguntar por comportamientos pasados antes que opiniones futuras.
- Separar lo que la persona dice de lo que hizo.
- No convertir 5 entrevistas en tamaño de mercado.
- Registrar evidencia contradictoria.

## Fuentes sugeridas del canon

Busca primero en el catálogo `data/business_sources.json` los IDs:

- `yc-pmf`
- `yc-school`
- `lean-startup-book`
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
