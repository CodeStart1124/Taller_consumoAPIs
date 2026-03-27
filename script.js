const botonCargar = document.getElementById("botonCargar");
const mensaje = document.getElementById("mensaje");
const listaUsuarios = document.getElementById("listaUsuarios");

botonCargar.addEventListener("click", function () {
  // Limpio la lista para que no se acumulen usuarios al volver a dar clic
  listaUsuarios.innerHTML = "";

  mensaje.textContent = "Cargando usuarios...";

  // Hago la petición a la API (aquí es donde vienen los datos desde internet)
  fetch("https://jsonplaceholder.typicode.com/users")

    .then(function (respuesta) {
      // Si algo salió mal con la petición, fuerzo un error
      if (!respuesta.ok) {
        throw new Error("Error en la respuesta de la API");
      }

      // Convierto la respuesta a JSON para poder usarla en JS
      return respuesta.json();
    })

    //Aqui le pedimos al then que cuando tenga los datos, los guarde en una variable llamada "usuarios"
    .then(function (usuarios) {
      mensaje.textContent = "Usuarios cargados correctamente";

      // Recorro cada usuario que llegó desde la API
      usuarios.forEach(function (usuario) {
        const item = document.createElement("li");

        // Uso innerHTML porque quiero meter etiquetas HTML (strong, br)
        item.innerHTML = `
          <strong>Nombre:</strong> ${usuario.name} <br>
          <strong>Correo:</strong> ${usuario.email} <br>
          <strong>Ciudad:</strong> ${usuario.address.city}
        `;

        listaUsuarios.appendChild(item);
      });
    })

    .catch(function (error) {
      mensaje.textContent = "Error al cargar los usuarios";

      // Esto solo es para revisar el error en consola (no lo ve el usuario)
      console.error(error);
    });
});