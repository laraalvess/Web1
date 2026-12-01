// Datos de ejemplo. Las fotos de picsum son aleatorias (no muestran el producto),
// así que se tratan como decorativas: alt vacío.
const foto = (semilla) => `https://picsum.photos/seed/${semilla}/600/400`

export const productos = [
  {
    id: 4,
    titulo: 'Monitor de 27 pulgadas',
    descripcion: 'Panel IPS 4K con cobertura del 99 % sRGB.',
    precio: 349,
    imagen: foto('monitor'),
    nuevo: true,
  },
]
