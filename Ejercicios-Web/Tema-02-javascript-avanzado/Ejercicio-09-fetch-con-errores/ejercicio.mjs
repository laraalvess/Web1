// Ejercicio 9 · fetch con manejo de errores
// Alumna: Lara Alves
// Ejecutar con: node ejercicio.mjs   (Node 22 o superior)

async function obtenerNombresUsuarios(url = "https://jsonplaceholder.typicode.com/users") {
  try {
    const respuesta = await fetch(url);

    // fetch solo rechaza por errores de red; un 404 o un 500 hay que comprobarlos a mano.
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }

    const usuarios = await respuesta.json();
    return usuarios.map((usuario) => usuario.name);
  } catch (error) {
    console.error("No se pudieron obtener los usuarios:", error.message);
    return [];
  }
}

// Caso correcto
console.log("Usuarios:", await obtenerNombresUsuarios());

// Caso de error (la URL no existe → 404) → devuelve []
console.log("URL rota:", await obtenerNombresUsuarios("https://jsonplaceholder.typicode.com/no-existe"));
