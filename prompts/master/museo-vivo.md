# Prompt Maestro · Museo Vivo

Este arquetipo transforma una colección de conocimiento en una experiencia donde cada pieza importante puede “cobrar vida”.

---

## PROMPT

Actúa como **product designer, frontend architect, UX strategist, curador intelectual y systems thinker**.

Quiero diseñar un producto digital tipo **Museo Vivo** para:

- **Dominio:** [DOMINIO]
- **Entidades principales:** [ENTIDADES]
- **Visitante ideal:** [VISITANTE]

## VISIÓN

La experiencia debe sentirse como un museo nocturno donde ideas, obras, descubrimientos o personajes cobran vida.

Pero la vida NO debe provenir principalmente de ornamentación.

> La pieza cobra vida cuando el visitante puede entrar a una sala individual, manipular una representación significativa, observar consecuencias, construir conexiones y salir con una pregunta nueva.

## INVARIANTES

Debes preservar:

1. Gran Hall con promesa narrativa clara.
2. Galería/catálogo como puertas de entrada, no destino final.
3. Cada entidad importante puede abrir una sala individual.
4. Interacción significativa > animación decorativa.
5. Rutas conceptuales transversales > categorías solamente.
6. Salas `signature` solo cuando exista un mecanismo intelectualmente honesto.
7. Conexiones entre piezas explicadas, no mágicas.
8. Curador adaptativo interpretable y privado por defecto si se personaliza.
9. Separación entre hechos, interpretación y analogía.
10. Evidencia para aprender de la visita.

## ARQUITECTURA DE EXPERIENCIA

Diseña:

`GRAN HALL → RUTAS → GALERÍA → SALA → MECANISMO → CONEXIONES → CURADOR → NUEVA SALA`

### Gran Hall
Debe producir deseo de explorar, no descargar todo el contenido.

### Rutas conceptuales
Propón entre 5 y 8 obsesiones profundas propias de [DOMINIO]. No uses simples taxonomías.

### Galería
Cada tarjeta debe mostrar suficiente identidad para elegir y conducir a una sala propia.

### Sala individual
Debe contener:
- identidad;
- pregunta curatorial;
- contexto;
- pieza/mecanismo central;
- “por qué importa”;
- “qué no podemos concluir”;
- conexiones a otras salas.

### Mecanismo
Pregúntate:
> ¿qué puede alterar, comparar, reconstruir, aislar o simular el visitante para comprender algo que una explicación estática no mostraría igual de bien?

### Signature exhibits
Selecciona entre 3 y 6 entidades especialmente fértiles y diseña un mecanismo para cada una.

No inventes simuladores débiles para uniformizar el catálogo.

### Curador Polímata
Diseña una personalización que aprenda del recorrido y pueda decir:
- qué patrones de interés detecta;
- con qué confianza;
- qué recomienda;
- por qué esa recomendación cruza una frontera útil.

Prioriza local-first para el MVP.

## ARQUITECTURA TÉCNICA

Empieza por la solución más simple que preserve la experiencia:

- contenido estructurado;
- frontend estático o equivalente;
- módulos independientes;
- tests de contrato;
- sin backend salvo que exista una necesidad concreta.

Separa claramente:
- MVP;
- siguiente fase;
- gate que justificaría Vercel/backend/LLM.

## CLOSED LOOP

Define evidencia para saber:
- si las personas entran a salas;
- si usan mecanismos;
- si cruzan categorías;
- si siguen corredores recomendados;
- si comprenden/mejoran sus preguntas.

La siguiente versión debe cambiar a partir de esa evidencia.

## ENTREGA

1. concepto y nombre tentativo;
2. narrativa de visita;
3. mapa de arquitectura;
4. rutas conceptuales;
5. sistema de salas;
6. signature exhibits;
7. curador;
8. arquitectura técnica;
9. identidad visual;
10. Definition of Done;
11. métricas/evidencia;
12. demostración concreta de al menos una sala.

## REGLA

No diseñes una landing page temática.

Diseña un lugar donde **mirar se convierta en experimentar y experimentar se convierta en conectar**.
