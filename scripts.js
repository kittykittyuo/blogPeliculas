// ==================================================
// 1. CONEXIÓN CON LA API Y ELEMENTOS DE HTML
// ==================================================

// Dirección de nuestra API
const api = "http://127.0.0.1:8000";

// Direcciones de cada sección
const urlPeliculas = `${api}/peliculas/`;
const urlResenas = `${api}/resenas/`;
const urlGeneros = `${api}/generos/`;

// Elementos de la página
const formulario = document.querySelector("form");
const listaPeliculas = document.querySelector(".lista");

const listaFavoritos = document.querySelector(".carrito");
const botonCarrito = document.querySelector(".carritomexa");
const ventanaCarrito = document.querySelector(".ventanacarrito");
const cerrarCarrito = document.querySelector(".cerrarcarrito");

// Lista donde guardamos las películas favoritas
let favoritos = [];


// ==================================================
// 2. INICIO DE LA PÁGINA
// ==================================================

// Esta función se ejecuta cuando abrimos la página
async function iniciarPagina() {
    await cargarGeneros(formulario.querySelector(".generos"));
    await mostrarPeliculas();

    // Cuando enviamos el formulario, agregamos una película
    formulario.addEventListener("submit", function(e) {
        e.preventDefault();
        agregarPelicula();
    });

    // Abrir la ventana de favoritos
    botonCarrito.addEventListener("click", function() {
        ventanaCarrito.showModal();
    });

    // Cerrar la ventana de favoritos
    cerrarCarrito.addEventListener("click", function() {
        ventanaCarrito.close();
    });
}

iniciarPagina();


// ==================================================
// 3. CARGAR LOS GÉNEROS
// ==================================================

// Obtener los géneros de la API y mostrarlos en un selector
async function cargarGeneros(selector, seleccionados = []) {
    const respuesta = await fetch(urlGeneros);
    const generos = await respuesta.json();

    selector.replaceChildren();

    generos.forEach(function(genero) {
        const opcion = document.createElement("option");

        opcion.value = genero.id_genero;
        opcion.textContent = genero.nombre;

        // Marcar los géneros que ya tiene la película
        if (seleccionados.includes(Number(genero.id_genero))) {
            opcion.selected = true;
        }

        selector.append(opcion);
    });
}


// ==================================================
// 4. MOSTRAR LAS PELÍCULAS
// ==================================================

// Obtener las películas de la API y mostrarlas en la página
async function mostrarPeliculas() {
    try {
        const respuesta = await fetch(urlPeliculas);

        if (!respuesta.ok) {
            throw new Error();
        }

        const peliculas = await respuesta.json();

        listaPeliculas.replaceChildren();

        peliculas.forEach(function(pelicula) {
            crearItemPelicula(pelicula);
        });

    } catch (error) {
        console.log(error);
        alert("No se pudieron cargar las películas");
    }
}


// ==================================================
// 5. CREAR CADA PELÍCULA EN LA PÁGINA
// ==================================================

// Armar la parte visual de cada película
function crearItemPelicula(pelicula) {
    const item = document.createElement("li");

    // Imagen de la película
    const imagen = document.createElement("img");
    imagen.src = pelicula.portada;
    imagen.alt = pelicula.titulo;

    // Título
    const titulo = document.createElement("h2");
    titulo.textContent = pelicula.titulo;

    // Géneros y año
    const datos = document.createElement("p");
    datos.textContent = `Géneros: ${pelicula.generos.join(", ") || "Sin género"} | Año: ${pelicula.anio}`;

    // Director
    const director = document.createElement("p");
    director.textContent = `Director: ${pelicula.director}`;

    // Descripción
    const descripcion = document.createElement("p");
    descripcion.textContent = pelicula.sinopsis;

    // Botón para eliminar
    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    eliminar.onclick = function() {
        eliminarPelicula(pelicula.id_pelicula);
    };

    // Botón para agregar a favoritos
    const favorito = document.createElement("button");
    favorito.textContent = "Favorito";
    favorito.onclick = function() {
        agregarFavorito(pelicula);
    };

    // Botón para actualizar
    const actualizar = document.createElement("button");
    actualizar.textContent = "Actualizar";
    actualizar.onclick = function() {
        actualizarPelicula(pelicula);
    };

    // Sección de reseñas
    const resenas = document.createElement("div");

    const tituloResenas = document.createElement("h4");
    tituloResenas.textContent = "Reseñas:";

    const listaResenas = document.createElement("ul");

    const ver = document.createElement("button");
    ver.textContent = "Ver reseñas";
    ver.onclick = function() {
        verResenas(pelicula, listaResenas);
    };

    const escribir = document.createElement("button");
    escribir.textContent = "Escribir reseña";
    escribir.onclick = function() {
        escribirResena(pelicula, listaResenas);
    };

    resenas.append(tituloResenas, ver, escribir, listaResenas);

    // Agregar todos los elementos a la película
    item.append(
        imagen,
        titulo,
        datos,
        director,
        descripcion,
        resenas,
        eliminar,
        actualizar,
        favorito
    );

    listaPeliculas.append(item);
}


// ==================================================
// 6. ELIMINAR UNA PELÍCULA
// ==================================================

// Eliminar una película de la base de datos
async function eliminarPelicula(id) {
    try {
        const respuesta = await fetch(`${urlPeliculas}${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error();
        }

        await mostrarPeliculas();
        alert("Película eliminada correctamente");

    } catch (error) {
        alert("No se pudo eliminar la película");
    }
}


// ==================================================
// 7. AGREGAR Y MOSTRAR FAVORITOS
// ==================================================

// Agregar una película a favoritos
function agregarFavorito(pelicula) {
    const existe = favoritos.some(function(p) {
        return p.id_pelicula === pelicula.id_pelicula;
    });

    if (existe) {
        alert("La película ya está en favoritos");
        return;
    }

    favoritos.push(pelicula);

    mostrarFavoritos();
    alert("Película añadida a favoritos");
}

// Mostrar las películas favoritas
function mostrarFavoritos() {
    listaFavoritos.replaceChildren();

    favoritos.forEach(function(pelicula) {
        const item = document.createElement("li");

        item.textContent = `${pelicula.titulo} - ${pelicula.anio}`;

        listaFavoritos.append(item);
    });
}


// ==================================================
// 8. ACTUALIZAR UNA PELÍCULA
// ==================================================

// Abrir una ventana para modificar los datos de una película
async function actualizarPelicula(pelicula) {
    const ventana = document.createElement("dialog");
    const formularioEditar = document.createElement("form");

    // Mostrar los datos actuales en los campos
    const titulo = document.createElement("input");
    titulo.value = pelicula.titulo;

    const anio = document.createElement("input");
    anio.type = "number";
    anio.value = pelicula.anio;

    const portada = document.createElement("input");
    portada.value = pelicula.portada;

    const director = document.createElement("input");
    director.value = pelicula.director;

    const sinopsis = document.createElement("textarea");
    sinopsis.value = pelicula.sinopsis;

    // Selector de géneros
    const generos = document.createElement("select");
    generos.multiple = true;

    await cargarGeneros(generos, pelicula.generos_ids);

    // Botón para guardar los cambios
    const enviar = document.createElement("button");
    enviar.textContent = "Guardar cambios";

    formularioEditar.append(
        titulo,
        anio,
        portada,
        director,
        sinopsis,
        generos,
        enviar
    );

    ventana.append(formularioEditar);
    document.body.append(ventana);

    // Eliminar la ventana cuando se cierra
    ventana.addEventListener("close", function() {
        ventana.remove();
    });

    ventana.showModal();

    // Guardar los cambios en la API
    formularioEditar.addEventListener("submit", async function(e) {
        e.preventDefault();

        const datos = {
            titulo: titulo.value,
            anio: Number(anio.value),
            portada: portada.value,
            director: director.value,
            sinopsis: sinopsis.value,
            generos: Array.from(generos.selectedOptions).map(function(opcion) {
                return Number(opcion.value);
            })
        };

        try {
            const respuesta = await fetch(`${urlPeliculas}${pelicula.id_pelicula}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            });

            if (!respuesta.ok) {
                throw new Error();
            }

            ventana.close();
            await mostrarPeliculas();

            alert("Película actualizada correctamente");

        } catch (error) {
            alert("No se pudo actualizar la película");
        }
    });
}


// ==================================================
// 9. VER LAS RESEÑAS
// ==================================================

// Mostrar las reseñas de una película
async function verResenas(pelicula, lista) {
    try {
        const respuesta = await fetch(urlResenas);

        if (!respuesta.ok) {
            throw new Error();
        }

        const todasLasResenas = await respuesta.json();

        lista.replaceChildren();

        // Buscar solamente las reseñas de esta película
        const resenas = todasLasResenas.filter(function(resena) {
            return Number(resena.id_pelicula) === Number(pelicula.id_pelicula);
        });

        // Mostrar un mensaje si todavía no hay reseñas
        if (resenas.length === 0) {
            const item = document.createElement("li");
            item.textContent = "Todavía no hay reseñas.";

            lista.append(item);
        }

        // Mostrar cada reseña encontrada
        resenas.forEach(function(resena) {
            const item = document.createElement("li");

            item.textContent = `Anónimo (${resena.puntaje} ⭐): ${resena.comentario}`;

            lista.append(item);
        });

    } catch (error) {
        console.log(error);
        alert("No se pudieron cargar las reseñas");
    }
}


// ==================================================
// 10. ESCRIBIR UNA RESEÑA
// ==================================================

// Abrir una ventana para escribir una reseña
async function escribirResena(pelicula, lista) {
    const ventana = document.createElement("dialog");
    const formularioResena = document.createElement("form");

    const titulo = document.createElement("h3");
    titulo.textContent = `Reseña para ${pelicula.titulo}`;

    // Selector para elegir el puntaje
    const puntaje = document.createElement("select");

    for (let i = 1; i <= 5; i++) {
        const opcion = document.createElement("option");

        opcion.value = i;
        opcion.textContent = `${i} estrellas`;

        puntaje.append(opcion);
    }

    // Campo para escribir el comentario
    const comentario = document.createElement("textarea");
    comentario.placeholder = "Escribí tu reseña...";
    comentario.required = true;

    // Botón para publicar
    const enviar = document.createElement("button");
    enviar.textContent = "Publicar reseña";

    // Botón para cerrar la ventana
    const cerrar = document.createElement("button");
    cerrar.type = "button";
    cerrar.textContent = "Cerrar";

    cerrar.onclick = function() {
        ventana.close();
    };

    formularioResena.append(titulo, puntaje, comentario, enviar, cerrar);

    ventana.append(formularioResena);
    document.body.append(ventana);

    // Eliminar la ventana cuando se cierra
    ventana.addEventListener("close", function() {
        ventana.remove();
    });

    // Guardar la reseña en la API
    formularioResena.addEventListener("submit", async function(e) {
        e.preventDefault();

        const datos = {
            id_pelicula: pelicula.id_pelicula,
            puntaje: Number(puntaje.value),
            comentario: comentario.value.trim()
        };

        if (!datos.comentario) {
            return;
        }

        try {
            const respuesta = await fetch(urlResenas, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            });

            if (!respuesta.ok) {
                throw new Error();
            }

            ventana.close();

            await verResenas(pelicula, lista);

            alert("¡Reseña publicada correctamente!");

        } catch (error) {
            alert("No se pudo publicar la reseña");
        }
    });

    ventana.showModal();
}


// ==================================================
// 11. AGREGAR UNA PELÍCULA NUEVA
// ==================================================

// Tomar los datos del formulario y guardarlos en la API
async function agregarPelicula() {
    try {
        const generos = formulario.querySelector(".generos");

        const datos = {
            titulo: formulario.querySelector(".nombre").value,
            anio: Number(formulario.querySelector(".añoEstreno").value),
            portada: formulario.querySelector(".portada").value,
            director: formulario.querySelector(".director").value,
            sinopsis: formulario.querySelector(".descripcion").value,

            generos: Array.from(generos.selectedOptions).map(function(opcion) {
                return Number(opcion.value);
            })
        };

        const respuesta = await fetch(urlPeliculas, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        if (!respuesta.ok) {
            throw new Error();
        }

        // Limpiar el formulario y actualizar la lista
        formulario.reset();

        await mostrarPeliculas();

        alert("Película agregada correctamente");

    } catch (error) {
        console.log(error);
        alert("No se pudo agregar la película");
    }
}