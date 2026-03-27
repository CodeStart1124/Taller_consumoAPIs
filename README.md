## document.getElementById

    document.getElementById sirve para buscar y traer un elemento del HTML usando su id, para poder manipularlo con JavaScript.

## botonCargar.addEventListener("click", function () {

    Sirve para escuchar cuando el usuario hace clic en el botón

    addEventListener = “estar pendiente de un evento”
    "click" = el evento es un clic
    function () {} = lo que se va a ejecutar cuando hagan clic

    En pocas palabras:
    “Cuando alguien haga clic en el botón, ejecuta este código”

## listaUsuarios.innerHTML = "";

    Sirve para borrar todo lo que hay dentro de la lista

    innerHTML = el contenido interno del elemento
    "" = vacío → lo deja en blanco

    En pocas palabras:
    “Limpia la lista antes de volver a llenarla”

## .then(function (respuesta) {

## if (!respuesta.ok) {

## throw new Error("Error en la respuesta de la API");

## }

    .then → recibe la respuesta
    respuesta.ok → verifica si salió bien
    throw new Error → manda el error al catch

## usuarios.forEach(function (usuario) {

    forEach sirve para recorrer una lista (array) y ejecutar algo con cada elemento.

## item.innerHTML = `

## <strong>Nombre:</strong> ${usuario.name} <br>

## <strong>Correo:</strong> ${usuario.email} <br>

## <strong>Ciudad:</strong> ${usuario.address.city}

## `;

    innerHTML
    Mete contenido HTML dentro del <li>

    No solo texto, sino también etiquetas como <strong> o <br>

## .catch(function (error) {

    .catch → maneja errores
