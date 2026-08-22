# Canon de fuentes para Business Prompt Engineering

## Tesis

Una colección de prompts de negocios se vuelve peligrosa si mezcla sin distinción:
- frameworks oficiales;
- investigación empírica;
- artículos profesionales;
- conocimiento de comunidad;
- libros;
- opiniones virales.

Por eso cada fuente en `data/business_sources.json` declara su **tipo de señal**.

## Jerarquía de procedencia

### 1. Fuente primaria / framework oficial
Úsala para definir reglas del marco.

Ejemplos:
- Agile Manifesto;
- Scrum Guide;
- documentación oficial de Google Cloud, AWS o Microsoft.

### 2. Investigación
Úsala para sostener afirmaciones empíricas y benchmarks contextualizados.

Ejemplo:
- DORA / State of DevOps.

### 3. Portal profesional
Úsalo para marcos de aplicación, síntesis de mercado y casos.

Ejemplos:
- Harvard Business Review;
- McKinsey Growth, Marketing & Sales;
- Stripe Atlas.

### 4. Comunidad / escuela práctica
Úsala para heurísticas de practitioners, especialmente en etapas tempranas.

Ejemplo:
- Y Combinator / Startup School.

### 5. Libro
Úsalo como modelo mental estructurado, no como evidencia causal por sí solo.

Ejemplos iniciales:
- *The Lean Startup*;
- *Lean Analytics*;
- *Good Strategy / Bad Strategy*;
- *INSPIRED*;
- *Accelerate*;
- *Team Topologies*;
- *Designing Machine Learning Systems*.

## Por qué no existe una lista definitiva

“Bestseller”, “clásico” y “recomendado por la comunidad” son señales distintas.

El catálogo debe registrar la procedencia:
- publisher/editorial;
- award;
- lista editorial;
- ventas reportadas por autor/editor;
- adopción profesional;
- investigación asociada.

No debe convertir popularidad en verdad.

## Política de actualización

Cada fuente debe tener:
- URL original;
- publisher;
- tópico;
- señal de procedencia;
- por qué es útil;
- prompts relacionados.

Cuando una fuente técnica quede obsoleta, se actualiza el enlace o se marca la versión. Un prompt de MLOps no debe depender de documentación abandonada si existe una arquitectura v2 vigente.

## Uso dentro de prompts

Cada Prompt Maestro de negocio incluye IDs de fuentes sugeridas.

La instrucción no es:
> “obedece estos libros”.

Es:
> “usa estas fuentes como marcos; diferencia framework, evidencia, práctica e interpretación”.

Ese matiz es parte de la disciplina epistemológica del repositorio.
