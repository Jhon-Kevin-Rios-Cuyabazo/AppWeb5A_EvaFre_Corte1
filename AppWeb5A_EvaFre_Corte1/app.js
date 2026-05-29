"use strict";

const productos = [];

const formulario = document.getElementById("formulario-producto");
const galeria = document.getElementById("galeria-productos");
const contador = document.getElementById("contador");
const inputBuscar = document.getElementById("buscar");

const mostrarProductos = () => {
    galeria.textContent = "";

    productos.forEach((prod) => {
        const card = document.createElement("article");
        card.classList.add("producto-card");

        const titulo = document.createElement("h3");
        titulo.textContent = prod.nombre;
        card.appendChild(titulo);

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        card.appendChild(btnEliminar);

        galeria.appendChild(card);
    });

    contador.textContent = productos.length;
};

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombreInput = document.getElementById("nombre").value;
    const categoriaInput = document.getElementById("categoria").value;
    const precioInput = document.getElementById("precio").value;

    if (nombreInput === "") {
        alert("Faltan datos");
        return;
    }

    productos.push({
        nombre: nombreInput,
        categoria: categoriaInput,
        precio: precioInput
    });

    mostrarProductos();
    formulario.reset();
});

inputBuscar.addEventListener("input", () => {});