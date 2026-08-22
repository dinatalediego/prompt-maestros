# 05 · Rúbrica de calidad de un Prompt Maestro

Esta rúbrica sirve antes de ejecutar un prompt y después de observar sus resultados.

Cada dimensión se puntúa de **0 a 4**.

| Dimensión | 0 | 2 | 4 |
|---|---|---|---|
| **Fidelidad de visión** | genérico | conserva parte de la intención | preserva visión y tensiones esenciales |
| **Ejecutabilidad** | solo reflexión | propone acciones | produce artefactos, contratos y decisiones |
| **Interactividad / mecanismo** | decoración | interacción superficial | el usuario altera estado y aprende del resultado |
| **Disciplina epistemológica** | confunde hecho e interpretación | separa parcialmente | distingue hecho, inferencia, analogía y límite |
| **Observabilidad** | no se puede evaluar | algunos criterios | evidencia y métricas claras |
| **Cierre de ciclo** | termina al entregar | sugiere mejoras | evidencia → evaluación → promoción → siguiente hipótesis |
| **Transferibilidad** | depende de nombres concretos | adaptable con retrabajo | invariantes y variables explícitos |
| **Humanidad / contexto** | reduce la realidad al score | reconoce límites | preserva contexto y derecho a interpretar/corregir |

## Score orientativo

- **0–10 · Prompt operativo**: puede resolver una tarea, no es maestro.
- **11–19 · Buen prompt estructurado**: útil, pero el ciclo o la transferencia son débiles.
- **20–26 · Prompt Maestro candidato**: arquitectura consistente y reusable.
- **27–32 · Prompt Maestro probado**: además de diseño sólido, existe evidencia de ejecuciones y aprendizaje.

## Rúbrica ex ante

Antes de ejecutar, evaluar:

- ¿la visión es inequívoca?
- ¿hay invariantes?
- ¿el output es verificable?
- ¿se sabe qué no debe hacer?
- ¿existe Definition of Done?
- ¿puede fallar de una forma observable?

## Rúbrica ex post

Después de ejecutar:

- ¿qué produjo realmente?
- ¿qué partes del output requirieron corrección humana?
- ¿qué decisión inesperada fue valiosa?
- ¿qué requisito se cumplió formalmente pero perdió el espíritu?
- ¿qué evidencia cambió nuestra opinión?
- ¿qué se incorpora al próximo challenger?

## Regla de promoción

No promover una nueva versión solo porque el output “gusta más”.

Una versión challenger debe declarar **qué hipótesis cambió** y mostrar mejora en las dimensiones objetivo sin degradar de forma material las demás.

## Evidencia mínima por arquetipo

### Museo Vivo
- porcentaje de salas que abren una experiencia propia;
- cantidad de interacciones significativas;
- cruces entre disciplinas/categorías;
- razones explícitas de recomendación;
- feedback sobre comprensión/curiosidad.

### Sistema analítico
- cobertura de datos;
- reproducibilidad;
- calidad del modelo/decisión;
- errores detectados;
- impacto sobre decisión real.

### Prompt de escritura/reflexión
- preservación de voz/propósito;
- estructura;
- exactitud factual;
- retrabajo humano;
- utilidad percibida.
