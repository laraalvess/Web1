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
]
