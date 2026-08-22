# Meta Prompt · Sintetizar un historial en un Prompt Maestro

Úsalo cuando una buena solución haya nacido de muchos prompts iterativos y quieras convertir ese proceso en un arquetipo reusable.

---

## PROMPT

Actúa como **prompt archaeologist, systems designer y editor de decisiones**.

Te proporcionaré un historial de prompts, respuestas, correcciones y decisiones que produjo un resultado valioso.

Tu trabajo NO es resumir la conversación cronológicamente.

Debes reconstruir el **sistema de decisiones** que emergió.

### INPUT

[PEGAR HISTORIAL / PROMPTS / RESPUESTAS / DECISIONES]

## PASO 1 · IDENTIFICA LA VISIÓN FINAL

Explica:
- qué producto/experiencia terminó buscándose;
- qué cambió respecto de la intención inicial;
- qué frases o principios se volvieron decisivos.

## PASO 2 · SEPARA DECISIONES DE ACCIDENTES

Clasifica cada hallazgo importante como:

- `INVARIANTE`: debe sobrevivir a otros dominios;
- `ADAPTADOR`: depende del dominio;
- `IMPLEMENTACIÓN`: depende de tecnología actual;
- `DESCARTADO`: se probó o discutió y no conviene conservar;
- `HIPÓTESIS`: todavía requiere evidencia.

## PASO 3 · RECUPERA LOS GIROS DE CALIDAD

Busca momentos donde la solución mejoró cualitativamente.

Ejemplos:
- “más decoración” → “mecanismo interactivo”;
- catálogo → salas individuales;
- recomendación opaca → explicación del porqué;
- backend inmediato → local-first;
- prompt aislado → ciclo con tests y evidencia.

Para cada giro explica **qué problema resolvió**.

## PASO 4 · DETECTA EL CLOSED LOOP

Reconstruye:
- qué se construyó;
- cómo se verificó;
- qué evidencia apareció;
- qué decisión se tomó después;
- qué quedó abierto.

Si no existió un ciclo, proponlo.

## PASO 5 · PRODUCE EL PROMPT MAESTRO

Genera un único prompt reusable con:

1. rol;
2. visión;
3. tensiones;
4. invariantes;
5. variables/adaptadores;
6. arquitectura;
7. mecanismos;
8. límites epistemológicos;
9. outputs;
10. Definition of Done;
11. evidencia;
12. promoción/aprendizaje.

## PASO 6 · PRODUCE ADAPTADORES

Crea un esquema mínimo para adaptar el Prompt Maestro a nuevos dominios sin copiarlo entero.

## PASO 7 · RÚBRICA

Evalúa el prompt resultante en:
- fidelidad;
- ejecutabilidad;
- epistemología;
- observabilidad;
- cierre de ciclo;
- transferibilidad.

## SALIDA

Entrega:

### A. Visión destilada
### B. Mapa de decisiones
### C. Invariantes
### D. Variables/adaptadores
### E. Giros que mejoraron el producto
### F. Prompt Maestro consolidado
### G. Rúbrica y debilidades
### H. Próximo challenger

## REGLA FINAL

No comprimas hasta perder el alma.

El objetivo no es hacer el prompt más corto: es hacer que **la próxima ejecución pueda recuperar las mejores decisiones sin tener que revivir toda la conversación original**.
