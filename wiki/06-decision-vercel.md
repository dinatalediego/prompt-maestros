# 06 · Decisión: Wiki, web y Vercel

## Decisión

El repositorio tendrá dos capas complementarias:

1. **Wiki/Markdown como fuente de verdad** para método, prompts, decisiones y ejemplos.
2. **Atelier web estático** como experiencia de exploración y demostración.

Vercel **sí amerita**, pero como capa de entrega y validación visual, no como requisito arquitectónico del método.

## Por qué la wiki es el núcleo

Los prompts maestros necesitan:

- diff y versionado;
- PRs y discusión;
- enlaces estables;
- estructura legible por humanos y agentes;
- posibilidad de comparar champion/challenger.

Markdown + Git resuelve esto con muy poca fricción.

## Por qué una web añade valor

Una biblioteca de prompts puede convertirse fácilmente en un cementerio de archivos. El Atelier permite:

- recorrer por arquetipo o dominio;
- visualizar el ciclo cerrado;
- comparar “visión”, “mecanismo” y “evidencia”;
- descubrir adaptadores;
- mostrar el método a otra persona sin pedirle que navegue carpetas.

La web es una **vista del conocimiento**, no otra fuente de verdad paralela.

## Por qué Vercel

Para el MVP actual no necesitamos backend. Un sitio estático basta.

Vercel aporta valor operativo en:

- preview deployment por rama/PR;
- una URL compartible para probar cambios visuales;
- promoción a producción después de validar;
- futura evolución a funciones/API si aparecen necesidades reales.

## Qué no haremos todavía

- no convertir todo a Next.js solo por desplegar en Vercel;
- no añadir base de datos sin casos de uso;
- no guardar prompts en dos sistemas distintos;
- no introducir un LLM server-side antes de validar la biblioteca y los flujos.

## Gate para backend

Backend/Vercel Functions se justifican cuando aparezca al menos uno:

1. cuentas y sincronización multi-dispositivo;
2. historial estructurado de ejecuciones;
3. experimentos champion/challenger con telemetría real;
4. generación dinámica desde el navegador;
5. colaboración, favoritos o anotaciones privadas;
6. curador conversacional.

## Arquitectura MVP

`Markdown/Git → catálogo JSON → HTML/CSS/JS → Preview/Production`

Esta arquitectura mantiene una propiedad importante: **si Vercel desaparece mañana, el conocimiento sigue íntegro en GitHub**.
