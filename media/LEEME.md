# Fotos y videos — espacios reservados

No hace falta tocar código. **Deja cada archivo con el nombre exacto** que está en la lista
y aparecerá solo en la web. Mientras no exista, la web muestra un marcador con la ruta.

## Fotos de producto → `media/products/`

| Archivo                                  | Producto                                |
|------------------------------------------|-----------------------------------------|
| `01-alimento-perro-adulto.jpg`           | Alimento Premium Perro Adulto 15 kg     |
| `02-alimento-gato-esterilizado.jpg`      | Alimento Gato Esterilizado 3 kg         |
| `03-snacks-dentales.jpg`                 | Snacks Dentales Pack 30                 |
| `04-arena-sanitaria.jpg`                 | Arena Sanitaria Aglomerante 10 kg       |
| `05-rascador-torre.jpg`                  | Rascador Torre 3 Niveles                |
| `06-cama-ortopedica.jpg`                 | Cama Ortopédica Antiestrés              |
| `07-pelota-dispensadora.jpg`             | Pelota Interactiva Dispensadora         |
| `08-kit-collar-correa.jpg`               | Kit Collar + Correa Reflectiva          |
| `09-shampoo-avena.jpg`                   | Shampoo Hipoalergénico de Avena         |
| `10-fuente-agua.jpg`                     | Fuente de Agua Automática 2.4 L         |

**Formato recomendado:** cuadradas, 1000 × 1000 px, fondo claro y uniforme, JPG de menos de 300 KB.

## Fotos del blog → `media/blog/`

`blog-01.jpg` … `blog-05.jpg` — horizontales, 1200 × 750 px.

## Foto principal → `media/hero.jpg`

Horizontal, 1200 × 900 px. Es la imagen grande de la portada.

## Videos → `media/video/`

| Archivo                  | Dónde aparece                                        |
|--------------------------|------------------------------------------------------|
| `recomendaciones.mp4`    | Video principal de la sección "En primera persona"   |
| `poster.jpg`             | Imagen de portada del video principal (1280 × 720)   |
| `clip-01.mp4`            | Clip corto dentro de la ficha del alimento para perro |
| `clip-05.mp4`            | Clip corto dentro de la ficha del rascador            |
| `clip-10.mp4`            | Clip corto dentro de la ficha de la fuente de agua    |

**Recomendación de video:** MP4 (H.264 + AAC), 1080p o 720p, menos de 40 MB para que cargue rápido.
Grábalo en horizontal para el video principal y de 30 a 60 segundos para los clips de producto.

> **Nota sobre Git:** las fotos `.jpg`/`.png` sí viajan en el repositorio, pero los
> `.mp4` están excluidos en `.gitignore` porque pesan demasiado. Si clonas el proyecto,
> copia los videos a mano en `media/video/`; mientras no estén, la web muestra el
> marcador de posición y todo lo demás funciona igual.

> ¿Quieres un clip en otro producto? Abre `script.js`, busca ese producto y escribe la ruta
> en su campo `clip`. Si lo dejas en `""`, simplemente no se muestra.

---

## Licencia de las fotos

Si publicas este proyecto (GitHub, portafolio, hosting), usa solo imágenes con
licencia para uso comercial y sin atribución obligatoria:

- **Unsplash** — https://unsplash.com
- **Pexels** — https://pexels.com
- **Pixabay** — https://pixabay.com

**No uses Google Imágenes** ni fotos tomadas de webs de tiendas reales: casi siempre
tienen derechos de autor y publicarlas es una infracción.

Búsquedas que dan buenos resultados (en inglés hay mucho más material):
`dog food bag` · `cat food` · `dog dental treats` · `cat litter` ·
`cat tree scratching post` · `dog bed` · `dog toy ball` · `dog collar leash` ·
`pet shampoo` · `pet water fountain`

**Consejo:** elige las 10 con fondo claro y liso. La grilla se ve mucho más
profesional cuando las fotos comparten estilo, aunque sean de autores distintos.
