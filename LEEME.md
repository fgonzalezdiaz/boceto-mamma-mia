# Boceto web de Mamma Mia ("Dal giorno alla notte")

Web estática en código propio: HTML, CSS y JavaScript sin módulos ni carga de datos, así que funciona con doble clic.

- **Ver en local:** descomprimir y abrir `index.html` (no hace falta internet).
- **GitHub Pages:** subir el contenido de esta carpeta a la raíz de un repositorio (o a `/docs`) y activar Pages en Settings → Pages. El sitio queda público y sin contraseña. Lleva `noindex` y `robots.txt` para que no lo indexen los buscadores, y un aviso de "Boceto".
- **Páginas:** `index.html` (portada), `carta.html`, `reservas.html`. La reserva está simulada: no envía ni guarda datos.
- **Librerías:** GSAP 3.12.5 + ScrollTrigger (licencia estándar gratuita de GSAP, uso comercial permitido; no quitar sus avisos). Fuentes Cormorant Garamond y Manrope (SIL OFL, licencias en `fonts/`), alojadas aquí mismo.
- **Fotos:** retoque de color provisional. La terraza de noche del fundido es un ajuste provisional que se rehará con IA. Fotos de clientes (TripAdvisor y Google): `hero-noche.jpg`, `plato-pasta.jpg` y `fachada.jpg`. Hay que sustituirlas antes de publicar nada definitivo.
- **Carta:** `js/carta-datos.js`, copiada de la carta pública del 22-11-2026 con las erratas corregidas. Pendiente de validar con el restaurante.
- Origen de cada foto: `../fotos-originales/listado.csv` y `listado-2.csv`.
