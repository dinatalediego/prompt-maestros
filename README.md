# Prompt Maestros

**Ingeniería de visión para cerrar ciclos entre experiencia humana, datos, producto y aprendizaje.**

> ¿Qué es humano sino experiencia que deja huellas? ¿Y qué es un dato sino una huella interpretada bajo un marco?

Este repositorio no trata los prompts como trucos de redacción. Los trata como **arquitecturas de intención**: contratos capaces de preservar una visión profunda, transformarla en un sistema ejecutable, exigir evidencia y aprender de lo que realmente ocurrió.

## La tesis

Un prompt maestro de calidad debe cerrar este ciclo:

`VISIÓN → CONTRATO → CONSTRUCCIÓN → EVIDENCIA → EVALUACIÓN → PROMOCIÓN → APRENDIZAJE → nueva VISIÓN`

Si solo produce una respuesta bonita, el ciclo queda abierto. Si construye algo pero no define cómo saber si funciona, también. Si mide pero no usa la evidencia para cambiar la siguiente versión, tampoco aprende.

## Qué contiene

- **Wiki / filosofía operativa**: por qué existe el método y cómo evita reducir lo humano a métricas.
- **Gramática de Prompt Maestro**: anatomía reusable para ciencia, arte, negocios y vida.
- **Closed-Loop Prompt Engineering**: cómo convertir una visión en un sistema que capture evidencia y promueva mejoras.
- **Arquetipos**: patrones de producto como `Museo Vivo`, `Laboratorio de Decisiones` o `Curador Adaptativo`.
- **Adaptadores de dominio**: arte, ciencia/datos y aspectos de la vida humana.
- **Ejemplos**: el Nobel Data Lab como caso retrospectivo y un Museo Vivo del Arte como demostración de transferencia.
- **Atelier web**: una interfaz estática para recorrer el sistema sin perder el rigor de la wiki.

## Empieza aquí

1. [Mapa de la wiki](wiki/README.md)
2. [Manifiesto: humano ↔ dato](wiki/01-manifiesto-humano-data.md)
3. [Anatomía de un Prompt Maestro](wiki/02-anatomia-prompt-maestro.md)
4. [Closed-Loop Prompt Engineering](wiki/03-cerrar-ciclos.md)
5. [Arquetipo: Museo Vivo](wiki/04-arquetipo-museo-vivo.md)
6. [Rúbrica de calidad](wiki/05-rubrica-calidad.md)
7. [Decisión de despliegue / Vercel](wiki/06-decision-vercel.md)

## Prompts reutilizables

- [`prompts/master/vision-a-sistema.md`](prompts/master/vision-a-sistema.md): transforma una visión profunda en un sistema construible.
- [`prompts/master/museo-vivo.md`](prompts/master/museo-vivo.md): arquetipo transferible de “museo que cobra vida”.
- [`prompts/meta/sintetizar-historial.md`](prompts/meta/sintetizar-historial.md): convierte una secuencia de prompts iterativos en un único Prompt Maestro con decisiones e invariantes.

## Adaptadores

- [Arte](prompts/adapters/arte.md)
- [Ciencia y datos](prompts/adapters/ciencia-data.md)
- [Vida humana](prompts/adapters/vida-humana.md)

## Ejecutar el Atelier

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000`.

## Definition of Done de un Prompt Maestro

Un Prompt Maestro no está “terminado” porque suene sofisticado. Debe:

- preservar la visión y sus tensiones esenciales;
- distinguir hechos, inferencias, analogías y decisiones editoriales;
- traducir visión a componentes y mecanismos;
- definir outputs y criterios de aceptación observables;
- incluir cómo demostrar la mejora;
- decidir qué queda fuera del MVP;
- registrar evidencia de uso o resultado;
- alimentar explícitamente la siguiente iteración.

**La unidad de trabajo no es el prompt. Es el ciclo cerrado.**
