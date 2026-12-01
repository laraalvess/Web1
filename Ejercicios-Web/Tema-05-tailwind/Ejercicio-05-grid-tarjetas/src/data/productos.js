// Datos de ejemplo. Las fotos de picsum son aleatorias (no muestran el producto),
// así que se tratan como decorativas: alt vacío.
const foto = (semilla) => `https://picsum.photos/seed/${semilla}/600/400`

export const productos = [
  {
    id: 1,
    titulo: 'Auriculares inalámbricos',
    descripcion: 'Cancelación de ruido activa y 30 horas de batería.',
    precio: 129.9,
    imagen: foto('auriculares'),
    nuevo: true,
  },
  {
    id: 2,
    titulo: 'Teclado mecánico',
    descripcion: 'Interruptores silenciosos y retroiluminación regulable.',
    precio: 89.5,
    imagen: foto('teclado'),
  },
  {
    id: 3,
    titulo: 'Ratón ergonómico',
    descripcion: 'Diseño vertical que reduce la tensión en la muñeca.',
    precio: 45,
    imagen: foto('raton'),
  },
  {
    id: 4,
    titulo: 'Monitor de 27 pulgadas',
    descripcion: 'Panel IPS 4K con cobertura del 99 % sRGB.',
    precio: 349,
    imagen: foto('monitor'),
    nuevo: true,
  },
  {
    id: 5,
    titulo: 'Webcam HD',
    descripcion: 'Vídeo 1080p y micrófono con reducción de ruido.',
    precio: 59.99,
    imagen: foto('webcam'),
  },
  {
    id: 6,
    titulo: 'Soporte para portátil',
    descripcion: 'Aluminio plegable con seis alturas.',
    precio: 32.5,
    imagen: foto('soporte'),
  },
  {
    id: 7,
    titulo: 'Lámpara de escritorio',
    descripcion: 'Luz LED regulable con carga inalámbrica integrada.',
    precio: 54.9,
    imagen: foto('lampara'),
  },
  {
    id: 8,
    titulo: 'Alfombrilla XL',
    descripcion: 'Superficie de tela con base antideslizante.',
    precio: 19.9,
    imagen: foto('alfombrilla'),
  },
]
