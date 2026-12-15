# Sonrisa Andina · Proyecto final de Desarrollo Web I

Sitio web estático de 7 páginas para "Sonrisa Andina", una clínica odontológica ficticia de Arequipa (Proyecto 3).
Curso: Desarrollo Web I · Docente: Mag. Charles García Donayres · IESTP «María Rosario Araoz Pinto».
Autor: Jose Trujillo · Entrega: miércoles 16/12/2026.

> La empresa, los precios, el número de WhatsApp, la dirección y las personas son "ficticios". Los testimonios están rotulados como «ejemplo (ficticio)».

## Cómo abrirlo

El catálogo y los horarios se leen con `fetch()` desde archivos JSON, y los navegadores bloquean `fetch` cuando abres un HTML con doble clic (`file://`). Usa un servidor local:

1. Abre la carpeta `sonrisa-andina` en Visual Studio Code.
2. Instala la extensión "Live Server".
3. Clic derecho en `index.html` → "Open with Live Server".

Bootstrap 5.3 y las fuentes (Poppins y Open Sans) se cargan por CDN, así que necesitas internet.

## Estructura

```
index.html · nosotros.html · catalogo.html · galeria.html
testimonios.html · faq.html · contacto.html
css/styles.css            Variables de marca, Flexbox, Grid, 3 puntos de quiebre
js/main.js                Menú hamburguesa, página activa, letra grande
js/validacion.js          Funciones puras: regex y fechas
js/citas-logica.js        Funciones puras: horarios disponibles (R17)
js/citas.js               DOM de la reserva con horarios (R17)
js/formulario.js          Validación accesible del formulario
js/catalogo.js            fetch + filtro por categoría
js/componentes.js         Acordeón, carrusel y lightbox
data/productos.json       12 servicios en 4 categorías
data/horarios.json        Horarios base y ocupados
img/                      Ilustraciones SVG originales
pruebas/pruebas.html      Pruebas de las funciones puras (también: node pruebas/pruebas.js)
sitemap.xml · robots.txt
```

## Requisitos del proyecto: qué está hecho y qué te toca

| Req. | Estado | Notas |
|---|---|---|
| R02 HTML semántico | Hecho | `header`, `nav`, `main`, `section`, `article`, `footer`; un solo `h1` por página. Falta pasar el validador del W3C y guardar la captura. |
| R03 Formulario | Hecho | Atributos nativos (`required`, `pattern`, `min`, `max`) más validación con JS. La sección multimedia es la galería. |
| R04 Variables CSS | Hecho | Paleta y tipografías en `:root`. |
| R05 Flexbox / R06 Grid | Hecho | Navegación, tarjetas y pie con Flexbox; catálogo y galería con Grid. |
| R07 Responsivo | Hecho | Mobile-first con quiebres a 768 y 1024 px; hero con `<picture>` y `object-fit`. Falta tomar las capturas en 320, 768 y 1024 px con DevTools. |
| R08 Framework | Hecho | Bootstrap 5.3: navbar, botones, tarjetas y formularios. Escribe la justificación en el informe. |
| R09 JavaScript | Hecho | Menú hamburguesa y validación con regex y mensajes accesibles. |
| R10 DOM | Hecho | Acordeón, carrusel y lightbox con teclado. |
| R11 JSON | Hecho | 12 ítems en 4 categorías, `fetch` con manejo de errores y filtro. |
| R12 Git y GitHub | Hecho | 15 o más commits repartidos, 2 ramas, 2 pull requests y `.gitignore`. |
| R13 IA | Parcial | Ver la declaración de abajo y completa tu bitácora de prompts. |
| R14 Rendimiento y SEO | Parcial | Metaetiquetas, `sitemap.xml`, `robots.txt` y carga diferida están hechos. Hecho el reporte de Lighthouse antes y después. Las imágenes son SVG (ligeras); si agregas fotos, conviértelas a WebP. |
| R15 Accesibilidad | Parcial | Enlace para saltar, foco visible, ARIA y teclado completo. Hecho la auditoría con WAVE o axe y corregir lo que reporte. |
| R16 Despliegue | Hecho | Netlify, Vercel o GitHub Pages con HTTPS y pruebas en 2 navegadores y 3 tamaños. |
| R17 Reserva de cita | Hecho | Elige servicio y fecha, lee `horarios.json`, bloquea los ocupados, muestra «sin atención» los domingos y anuncia la elección en una región `aria-live`. Lógica en `citas-logica.js`, con pruebas. |
| R18 Informe | Hecho | Plantilla institucional, APA 7.ª edición y sustentación de 10 minutos. |

## Antes de entregar

- En `sitemap.xml` y `robots.txt`, reemplaza `https://Jose-7w7.github.io/sonrisa-andina/` por tu URL real.
- Prueba cada página en el navegador y revisa que la consola no muestre errores.
- Sube a GitHub con commits claros, crea 2 ramas y 2 pull requests.
- Si cambias imágenes, mantén `alt`, créditos en APA y la etiqueta «ilustración de referencia».

## Declaración de uso de inteligencia artificial

Este sitio fue desarrollado con ayuda de un asistente de IA (Claude). La IA ayudo con la correcion de errores en el codigo del HTML, CSS y JavaScript y diseño las ilustraciones SVG.

## Créditos de imágenes

Todas las imágenes son ilustraciones vectoriales originales creadas para este trabajo (sin personas reales ni marcas).

Trujillo, J. (2026). *Ilustraciones de Sonrisa Andina* [Ilustraciones vectoriales]. Proyecto final de Desarrollo Web I, IESTP «María Rosario Araoz Pinto».
