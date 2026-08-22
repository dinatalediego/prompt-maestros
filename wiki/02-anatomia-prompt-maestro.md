# 02 · Anatomía de un Prompt Maestro

Un prompt maestro no es “un prompt muy largo”. Es un **sistema de restricciones y libertades** que permite trasladar una visión entre dominios sin destruir su esencia.

## Las 12 capas

### 1. Visión
Una frase que describa el cambio de experiencia buscado.

Ejemplo: *“Que el visitante no lea conocimiento como catálogo: que entre, manipule un mecanismo y salga con una conexión que antes no veía.”*

### 2. Tensión esencial
Toda visión profunda contiene una tensión que no conviene resolver demasiado pronto.

Ejemplos:
- belleza ↔ rigor;
- humanidad ↔ representación;
- exploración ↔ estructura;
- personalización ↔ privacidad;
- velocidad ↔ evidencia.

### 3. Sujeto / visitante / operador
¿Quién experimenta el sistema y qué intenta conseguir realmente?

### 4. Dominio y entidades
Qué objetos existen en el mundo del producto: obras, artistas, teorías, leads, proyectos, documentos, decisiones, etc.

### 5. Invariantes
Decisiones que deben sobrevivir aunque cambie el dominio o el frontend.

Ejemplo Museo Vivo:
- cada pieza importante abre una sala propia;
- la interacción debe enseñar algo, no decorar;
- las conexiones atraviesan categorías;
- el sistema explica sus recomendaciones.

### 6. Mecanismos
Qué puede hacer el usuario que cambie el estado del sistema.

Verbos útiles: comparar, reconstruir, alterar, simular, clasificar, contradecir, ordenar, conectar, falsar, elegir, observar consecuencias.

### 7. Modelo de datos / memoria
Qué necesita recordar el producto para funcionar y qué debe deliberadamente olvidar.

### 8. Contrato de salida
Qué artefactos concretos debe producir el agente: código, wiki, dataset, PR, test, storyboard, arquitectura, etc.

### 9. Criterios de verdad y calidad
Qué afirmaciones exigen fuentes, qué es interpretación, qué es analogía, qué debe demostrarse con tests.

### 10. Definition of Done
Condiciones binarias/observables de finalización. Evita el “se ve bien” como única validación.

### 11. Evidencia y telemetría
Qué comportamiento, resultado o test indicará que la visión llegó al mundo real.

### 12. Ciclo de aprendizaje
Cómo la evidencia modifica el prompt, el sistema o la siguiente decisión.

---

## Invariantes vs. variables

Este contraste hace transferible un prompt maestro.

| Tipo | Ejemplo Museo Vivo |
|---|---|
| Invariante | cada entidad puede convertirse en sala |
| Invariante | interacción significativa > decoración |
| Invariante | conexiones transversales |
| Variable | dominio: Nobel / arte / música |
| Variable | entidad: laureado / obra / compositor |
| Variable | mecanismo: simulación / capas / comparación |
| Variable | estética específica |

Un buen adaptador cambia las variables y conserva los invariantes.

## Señal de mala abstracción

Si al cambiar “Nobel” por “artista” el prompt sigue hablando de modelos causales, fue copiado, no abstraído.

Si al abstraer desaparece la idea de salas vivas, mecanismos y conexiones, fue generalizado demasiado y perdió el alma.

El arte del Prompt Maestro está en **abstraer sin vaciar**.
