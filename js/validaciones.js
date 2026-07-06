$(document).ready(function() {


    $('#nombre').on('change', validarCampoNombre);
    $('#usuario').on('change', validarCampoUsuario);
    $('#fechaIngreso').on('change', validarCampoFecha);
    $('#email').on('change', validarCampoEmail);
    $('#sitioWeb').on('change', validarCampoUrl);

    $('#formRegistro').on('submit', function(e) {
        e.preventDefault();
        if (validarFormularioCompleto()) {
            simularEnvio();
        }
    });

    $('#btnCancelar').on('click', function() {
        limpiarFormulario();
    });
});


function validarCampoNombre() {
    const valor = $('#nombre').val().trim();
    const esInvalido = valor === "";
    marcarInvalido('#nombre', esInvalido);
    return !esInvalido;
}

function validarCampoUsuario() {
    const valor = $('#usuario').val().trim();
    const esInvalido = valor === "";
    marcarInvalido('#usuario', esInvalido);
    return !esInvalido;
}



function validarCampoFecha() {
    const valor = $('#fechaIngreso').val();
    
    if (valor === "") {
        marcarInvalido('#fechaIngreso', true);
        return false;
    }

    const partes = valor.split('-');
    const anio = parseInt(partes[0], 10);


    if (anio < 1900 || anio > 2026) {
        marcarInvalido('#fechaIngreso', true);
        return false;
    }

    marcarInvalido('#fechaIngreso', false);
    return true;
}


function validarCampoEmail() {
    const valor = $('#email').val().trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Es inválido si está vacío O no cumple la regex.
    const esInvalido = valor === "" || !regexEmail.test(valor);
    marcarInvalido('#email', esInvalido);
    return !esInvalido;
}


function validarCampoUrl() {
    const valor = $('#sitioWeb').val().trim();
    const regexUrl = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    let esInvalido = false;
    if (valor !== "" && !regexUrl.test(valor)) {
        esInvalido = true;
    }
    marcarInvalido('#sitioWeb', esInvalido);
    return !esInvalido;
}

function validarFormularioCompleto() {
    let todoValido = true;
    todoValido = validarCampoNombre() && todoValido;
    todoValido = validarCampoUsuario() && todoValido;
    todoValido = validarCampoFecha() && todoValido;
    todoValido = validarCampoEmail() && todoValido;
    todoValido = validarCampoUrl() && todoValido;

    return todoValido;
}


function marcarInvalido(selector, errorPresente) {
    if (errorPresente) {
        $(selector).addClass('is-invalid').removeClass('is-valid');
    } else {
        $(selector).addClass('is-valid').removeClass('is-invalid');
    }
}


function limpiarFormulario() {
    $('#formRegistro')[0].reset();
    $('.form-control').removeClass('is-invalid is-valid');
}


function simularEnvio() {
    const datosUsuario = {
        nombre: $('#nombre').val(),
        usuario: $('#usuario').val(),
        fechaIngreso: $('#fechaIngreso').val(),
        email: $('#email').val(),
        sitioWeb: $('#sitioWeb').val()
    };

    
    console.log("Datos a simular envío (Objeto):", datosUsuario);

    alert("¡Envío de datos correcto!\nEl registro se ha procesado (Simulado de manera local y visto en consola).");
    
    limpiarFormulario();
    window.location.href = "index.html";
}