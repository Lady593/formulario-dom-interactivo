// Selección de elementos (OBLIGATORIO getElementById)
const form = document.getElementById("registroForm");
const btnEnviar = document.getElementById("btnEnviar");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const tipo = document.getElementById("tipo");
const terminos = document.getElementById("terminos");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorTelefono = document.getElementById("errorTelefono");
const errorGenero = document.getElementById("errorGenero");
const errorTipo = document.getElementById("errorTipo");
const errorTerminos = document.getElementById("errorTerminos");

const resultado = document.getElementById("resultado");
const jsonOutput = document.getElementById("jsonOutput");


// VALIDACIÓN EN TIEMPO REAL
form.addEventListener("input", validarFormulario);

function validarFormulario() {
    let valido = true;

    // Validar nombre
    if (nombre.value.trim() === "") {
        errorNombre.textContent = "Ingrese su nombre completo";
        valido = false;
    } else {
        errorNombre.textContent = "";
    }

    // Validar correo con regex
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo.value)) {
        errorCorreo.textContent = "Correo inválido";
        valido = false;
    } else {
        errorCorreo.textContent = "";
    }

    // Validar teléfono
    const regexTel = /^[0-9]{10}$/;
    if (!regexTel.test(telefono.value)) {
        errorTelefono.textContent = "Teléfono debe tener 10 dígitos";
        valido = false;
    } else {
        errorTelefono.textContent = "";
    }

    // Validar género
    const generoSeleccionado = document.querySelector('input[name="genero"]:checked');
    if (!generoSeleccionado) {
        errorGenero.textContent = "Seleccione el género";
        valido = false;
    } else {
        errorGenero.textContent = "";
    }

    // Validar tipo
    if (tipo.value === "") {
        errorTipo.textContent = "Seleccione un tipo de usuario";
        valido = false;
    } else {
        errorTipo.textContent = "";
    }

    // Validar términos
    if (!terminos.checked) {
        errorTerminos.textContent = "Debe aceptar los términos";
        valido = false;
    } else {
        errorTerminos.textContent = "";
    }

    // Desactivar o activar el botón
    btnEnviar.disabled = !valido;
}


// SUBMIT (sin recargar la página)
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const generoSeleccionado = document.querySelector('input[name="genero"]:checked').value;

    // Crear objeto tipo JSON
    const persona = {
        nombre: nombre.value,
        correo: correo.value,
        telefono: telefono.value,
        genero: generoSeleccionado,
        tipo: tipo.value,
        aceptaTerminos: terminos.checked
    };

    // LIMPIAR RESULTADOS ANTERIORES (OBLIGATORIO: eliminación dinámica)
    resultado.innerHTML = "";
    jsonOutput.textContent = "";

    // CREAR TARJETA DINÁMICA (OBLIGATORIO createElement)
    const card = document.createElement("div");
    card.className = "card p-3";

    card.innerHTML = `
        <h5>Datos Registrados:</h5>
        <p><strong>Nombre:</strong> ${persona.nombre}</p>
        <p><strong>Correo:</strong> ${persona.correo}</p>
        <p><strong>Teléfono:</strong> ${persona.telefono}</p>
        <p><strong>Género:</strong> ${persona.genero}</p>
        <p><strong>Tipo:</strong> ${persona.tipo}</p>
    `;

    // Insertar tarjeta en pantalla
    resultado.appendChild(card);

    // Mostrar JSON generado
    jsonOutput.textContent = JSON.stringify(persona, null, 2);
});
