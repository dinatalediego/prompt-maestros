# Adaptador de dominio · Ciencia y Data

Este adaptador preserva el espíritu del Prompt Maestro cuando el dominio involucra ciencia, datos, modelos o decisión analítica.

## Entidades

- preguntas;
- hipótesis;
- datasets;
- variables;
- mediciones;
- modelos;
- supuestos;
- experimentos;
- decisiones;
- errores;
- versiones champion/challenger.

## Tensiones fértiles

- predicción ↔ explicación;
- correlación ↔ causalidad;
- ajuste ↔ generalización;
- señal ↔ ruido;
- precisión ↔ interpretabilidad;
- velocidad ↔ reproducibilidad;
- automatización ↔ control humano.

## Rutas conceptuales

1. **Señal & ruido**
2. **Causalidad & contrafactuales**
3. **Representación & compresión**
4. **Incertidumbre & decisión**
5. **Memoria & reconstrucción**
6. **Complejidad & emergencia**
7. **Evidencia & promoción**

## Mecanismos útiles

- alterar supuestos y ver sensibilidad;
- comparar champion/challenger;
- corromper observaciones y reconstruir señal;
- simular contrafactuales;
- mostrar trade-offs entre métricas;
- revelar data leakage o cambios de definición;
- reproducir un pipeline desde evidencia cruda hasta decisión.

## Closed loop mínimo

`CAPTURAR EVIDENCIA → ENTRENAR/CONSTRUIR CHALLENGER → VALIDAR → PROMOVER/RECHAZAR → MONITOREAR → APRENDER`

Todo prompt de ciencia/data debe declarar:

- qué verdad conocida existe, si existe;
- qué métrica es objetivo y cuál solo proxy;
- qué baseline compite;
- qué datos no están disponibles;
- cómo detectar degradación;
- quién decide promoción.

## Anti-patrones

- “usar IA” como objetivo en sí mismo;
- modelo sin baseline;
- accuracy sin costo de error;
- visualización que no conduce a decisión;
- feature engineering sin provenance;
- inferencia causal sin identificación;
- score sin estrategia de operación.

## Prompt de activación

Usa `prompts/master/vision-a-sistema.md` y exige adicionalmente:

1. baseline;
2. contrato de datos;
3. test reproducible;
4. métrica de negocio/decisión;
5. champion/challenger;
6. promotion gate;
7. monitoring / evidence log.
