const btnGuardar = document.querySelector('.btnGuardar');
const nombre = document.querySelector('.nombre');
const correo = document.querySelector('.correo');
const edad = document.querySelector('.edad');
const pais = document.querySelector('.pais');

const mostrarNombre = document.querySelector('.mostrarNombre');
const mostrarCorreo = document.querySelector('.mostrarCorreo');
const mostrarEdad = document.querySelector('.mostrarEdad');
const mostrarPais = document.querySelector('.mostrarPais');

window.addEventListener('DOMContentLoaded', () => {
    if(localStorage.getItem("nombre")) {
        mostrarNombre.textContent = `Nombre: ${localStorage.getItem("nombre")}`;
        mostrarCorreo.textContent = `Correo: ${localStorage.getItem("correo")}`;
        mostrarEdad.textContent = `Edad: ${localStorage.getItem("edad")}`;
        mostrarPais.textContent = `País: ${localStorage.getItem("pais")}`;
    }
});

btnGuardar.addEventListener("click", () => {
    const valNombre = nombre.value;
    const valCorreo = correo.value;
    const valEdad = edad.value;
    const valPais = pais.value;

    localStorage.setItem("nombre", valNombre);
    localStorage.setItem("correo", valCorreo);
    localStorage.setItem("edad", valEdad);
    localStorage.setItem("pais", valPais);

    mostrarNombre.textContent = `Nombre: ${valNombre}`;
    mostrarCorreo.textContent = `Correo: ${valCorreo}`;
    mostrarEdad.textContent = `Edad: ${valEdad}`;
    mostrarPais.textContent = `País: ${valPais}`;
});
