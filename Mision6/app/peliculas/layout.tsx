// Layout anidado: solo envuelve /peliculas y /peliculas/[slug].
// Se mantiene montado al navegar entre la lista y el detalle.
export default function PeliculasLayout({ children }: LayoutProps<"/peliculas">) {
  return (
    <div className="seccion-peliculas">
      <p className="migas">CineClub / Películas</p>
      {children}
    </div>
  );
}
