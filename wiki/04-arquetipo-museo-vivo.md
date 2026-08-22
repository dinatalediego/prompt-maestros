# 04 · Arquetipo: Museo Vivo

El `Museo Vivo` es el primer arquetipo maduro del repositorio. Nació de una intuición de frontend y se convirtió en una arquitectura transferible.

## La intuición

> La sensación de que un museo “cobra vida” no proviene de añadir más decoración. Proviene de convertir cada pieza importante en una **exhibición individual interactiva**.

La estética puede invitar. El mecanismo hace que la pieza viva.

## Arquitectura

`GRAN HALL → RUTAS → GALERÍA → SALA INDIVIDUAL → MECANISMO → CONEXIONES → CURADOR → NUEVO RECORRIDO`

### Gran Hall
No explica todo. Produce deseo de entrar y ofrece una pregunta de partida.

### Rutas
No son taxonomías. Son obsesiones transversales: memoria, poder, causalidad, forma, identidad, evidencia, tiempo.

### Galería
Catálogo navegable. Cada entidad es una puerta, no el destino final.

### Sala individual
Contiene identidad, contexto, una pregunta curatorial y una pieza central.

### Mecanismo
El usuario debe poder cambiar algo y observar consecuencias.

### Conexiones
La sala ofrece pasadizos a entidades que comparten estructura, incluso si pertenecen a otra categoría.

### Curador
Aprende del recorrido de manera interpretable y explica por qué propone la próxima sala.

## Regla de “signature exhibit”

Una entidad se gradúa a `signature` cuando existe una interacción suficientemente fiel para enseñar un principio real.

No se inventa un simulador para llenar espacio.

Por eso un museo puede tener:

- 30 salas;
- 5 salas signature profundamente manipulables;
- 25 salas curatoriales más ligeras.

La honestidad epistemológica es más valiosa que la uniformidad visual.

## Transferencia a arte

La unidad deja de ser `Nobel` y pasa a ser `obra/artista/movimiento`.

Ejemplos de mecanismos:

- **Velázquez · Las Meninas**: activar/desactivar líneas de mirada y perspectiva; cambiar el punto de observación; explorar quién mira a quién.
- **Monet · series de luz**: comparar el mismo motivo bajo hora/atmósfera distinta y aislar color/luminancia.
- **Van Gogh**: comparar paleta, dirección de pincelada y ritmo entre obras; reconstruir cómo una decisión formal cambia la sensación.
- **Picasso / cubismo**: alternar representación tradicional y descomposición de múltiples puntos de vista.
- **Kandinsky**: manipular forma, color y ritmo para explorar su hipótesis sobre resonancia visual.

La interacción no pretende “explicar definitivamente” una obra. Hace visible una pregunta formal o histórica.

## Transferencia a otros dominios

### Música
Separar voces, modificar tempo, comparar armonías, seguir motivos.

### Historia
Alterar cronologías, comparar fuentes, reconstruir cadenas causales con incertidumbre explícita.

### Filosofía
Cambiar premisas y observar qué conclusiones sobreviven.

### Negocios
Modificar supuestos y observar decisiones, riesgo, conversión o cash flow.

### Vida humana
Explorar dilemas, memoria, hábitos, relaciones o identidad sin fingir que una métrica captura toda la experiencia.

## Invariantes del arquetipo

1. catálogo no es experiencia final;
2. cada pieza puede abrir una sala;
3. interacción significativa > animación decorativa;
4. conexiones por estructura > categorías solamente;
5. el visitante puede entender por qué se le recomienda algo;
6. la experiencia recoge evidencia para aprender;
7. lo no modelable se reconoce, no se esconde.
