# Señalética para una biblioteca que quiere crecer

## Problema

Una biblioteca abundante puede volverse paradójicamente menos útil: quien más ayuda necesita es quien menos vocabulario tiene para saber qué buscar.

Por eso `Prompt Maestros` no debe organizarse solo por taxonomías expertas (`MLOps`, `RevOps`, `pricing`, `GTM`). Debe ofrecer una segunda capa de navegación por **intención humana**.

Ejemplos:

- “Tengo una idea y no sé si merece existir”.
- “Estoy gastando en marketing pero no sé qué anuncio financiar”.
- “Tengo un dashboard lleno de números pero no sé qué decidir”.
- “Mi equipo hace Agile pero solo siento más reuniones”.
- “Mi modelo funciona en notebook y no sé cómo llevarlo a producción”.

La señalética traduce esas frases a rutas de prompts.

## Regla central

`INTENCIÓN → RUTA → PROMPT → ARTEFACTO → GATE → SIGUIENTE PROMPT`

No es un wizard que oculta complejidad. Es una capa de orientación que hace explícita la secuencia.

## Qué debe mostrar cada señal

1. **Situación reconocible**: lenguaje del usuario, no jerga.
2. **Persona**: founder, marketing, BI, product, engineering, ML.
3. **Resultado esperado**: qué existirá después del recorrido.
4. **Secuencia**: prompts en orden.
5. **Gate**: qué evidencia se necesita antes de avanzar.

## Diseño de la señalética

La interfaz conserva el lenguaje del Atelier:
- fondo nocturno;
- marcos finos;
- tipografía editorial;
- símbolos geométricos;
- luz cálida para indicar una ruta activa;
- verde tenue para gates/evidencia.

La señalética **no añade decoración arbitraria**. Cada elemento visual debe reducir una pregunta de navegación.

## Antipatrón

No hacer:

`100 prompts → menú gigante → usuario adivina`

Hacer:

`7 necesidades → 3–5 pasos → biblioteca completa si quiere profundizar`

## Métrica de éxito

La señalética funciona si:
- más visitantes abren un segundo prompt relacionado;
- baja el uso de búsquedas genéricas;
- las rutas llegan a un artefacto;
- el siguiente prompt recomendado tiene sentido retrospectivamente.

## Siguiente experimento

Registrar localmente, sin identidad:
- ruta elegida;
- prompts abiertos;
- punto de abandono;
- si el visitante vuelve al mapa.

Eso permitiría evolucionar la señalética hacia un curador adaptativo sin convertirla todavía en backend.
