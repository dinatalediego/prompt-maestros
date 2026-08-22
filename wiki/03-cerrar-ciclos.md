# 03 · Closed-Loop Prompt Engineering

La unidad de mejora no es el prompt: es el **ciclo cerrado**.

## El ciclo

`VISIÓN → CONTRATO → CONSTRUCCIÓN → EVIDENCIA → EVALUACIÓN → PROMOCIÓN → APRENDIZAJE`

### 1. Visión
Define la experiencia o decisión que queremos transformar.

### 2. Contrato
Convierte la visión en invariantes, outputs, límites y Definition of Done.

### 3. Construcción
El agente produce artefactos reales: código, wiki, datos, pruebas, interfaces, análisis.

### 4. Evidencia
Captura señales del mundo: tests, uso, conversiones, errores, decisiones, feedback, comportamiento.

### 5. Evaluación
Compara lo construido con el contrato. No pregunta solo “¿funciona?”, sino “¿conservó la visión?”.

### 6. Promoción
Una nueva versión no reemplaza a la anterior por entusiasmo. Se promueve cuando supera umbrales definidos.

### 7. Aprendizaje
La evidencia se transforma en una modificación explícita del prompt maestro, del adaptador o del sistema.

## Champion / Challenger aplicado a prompts

El patrón de ML en producción funciona sorprendentemente bien aquí:

- **Champion**: versión actual del Prompt Maestro.
- **Challenger**: variante que cambia una hipótesis concreta.
- **Evidence log**: resultados comparables.
- **Promotion gate**: regla para adoptar la nueva versión.

Ejemplo:

> Hipótesis: pedir primero una “tensión esencial” produce productos menos genéricos.

Champion: prompt sin bloque de tensión.  
Challenger: prompt con tensión explícita.  
Evidencia: rúbrica de fidelidad + diversidad de decisiones + retrabajo requerido.  
Promoción: challenger supera al champion sin empeorar claridad ni verificabilidad.

## Qué registrar por corrida

Una futura capa estructurada puede guardar:

- `prompt_id`
- `version`
- `domain_adapter`
- `input_vision`
- `invariants`
- `artifacts_created`
- `tests_run`
- `rubric_scores`
- `human_feedback`
- `unexpected_findings`
- `promotion_decision`
- `next_hypothesis`

## Gates mínimos

### Gate A · Fidelidad
¿El resultado conserva los invariantes de la visión?

### Gate B · Ejecutabilidad
¿Produce artefactos y decisiones, no solo prosa?

### Gate C · Evidencia
¿Existe una manera observable de demostrar mejora o fracaso?

### Gate D · Epistemología
¿Separa hechos, inferencias, analogías y preferencias?

### Gate E · Aprendizaje
¿La siguiente versión sabrá qué cambiar gracias a esta corrida?

## Anti-patrón: prompt infinito

Añadir instrucciones indefinidamente puede ocultar decisiones contradictorias. Antes de extender un Prompt Maestro:

1. identifica qué fallo ocurrió;
2. localiza qué capa del contrato no lo prevenía;
3. cambia solo esa capa;
4. añade una prueba o criterio que capture el fallo;
5. compara champion vs. challenger.

Así la biblioteca evoluciona por evidencia, no por acumulación.
