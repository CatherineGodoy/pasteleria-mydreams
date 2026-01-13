document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formulario-contacto");

  // === 1. VALIDACIÓN AL ENVIAR (CLICK EN EL BOTÓN) ===
  formulario.addEventListener("submit", function (evento) {
    // Detenemos el envío para revisar primero
    evento.preventDefault();

    // Obtenemos los elementos para poder cambiarles el borde de color
    const inputNombre = document.getElementById("nombre");
    const inputEmail = document.getElementById("email");
    const inputTelefono = document.getElementById("telefono");
    const inputAsunto = document.getElementById("asunto");
    const inputMensaje = document.getElementById("mensaje");

    // Obtenemos los valores LIMPIOS (sin espacios al inicio/final)
    let nombre = inputNombre.value.trim();
    let email = inputEmail.value.trim();

    // Para el teléfono, le quitamos cualquier espacio intermedio que el usuario haya puesto
    // Ejemplo: Si escribe "9 1234 5678", lo convertimos a "912345678"
    let telefono = inputTelefono.value.replace(/\s/g, "");

    let asunto = inputAsunto.value;
    let mensaje = inputMensaje.value.trim();

    let esValido = true;

    // --- REGLAS DE VALIDACIÓN (REGEX) ---
    let patronNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    let patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let patronTelefono = /^[0-9]+$/; // Solo números (el +56 ya está fijo)

    // A. Validar Nombre
    if (nombre === "") {
      mostrarError("nombre", "¡Ups! Olvidaste poner tu nombre.");
      esValido = false;
    } else if (!patronNombre.test(nombre)) {
      mostrarError("nombre", "El nombre no puede tener números ni símbolos.");
      esValido = false;
    } else {
      limpiarError("nombre");
    }

    // B. Validar Email
    if (email === "") {
      mostrarError("email", "Necesitamos tu email para responderte.");
      esValido = false;
    } else if (!patronEmail.test(email)) {
      mostrarError(
        "email",
        "El correo no es válido. Intenta con: nombre@ejemplo.com"
      );
      esValido = false;
    } else {
      limpiarError("email");
    }

    // C. Validar Teléfono 
    if (telefono === "") {
      mostrarError("telefono", "El teléfono es obligatorio.");
      esValido = false;
    } else if (!patronTelefono.test(telefono)) {
      mostrarError("telefono", "El teléfono solo puede contener números.");
      esValido = false;
    } else if (telefono.length < 9) {
      
      mostrarError(
        "telefono",
        "El número está incompleto (deben ser 9 dígitos)."
      );
      esValido = false;
    } else {
      limpiarError("telefono");
    }

    // D. Validar Asunto
    if (asunto === "") {
      mostrarError("asunto", "Por favor selecciona un motivo.");
      esValido = false;
    } else {
      limpiarError("asunto");
    }

    // E. Validar Mensaje 
    if (mensaje === "") {
      mostrarError("mensaje", "No puedes enviar un mensaje vacío.");
      esValido = false;
    } else if (mensaje.length < 10) {
      
      mostrarError(
        "mensaje",
        "Tu mensaje es muy breve. Por favor danos más detalles."
      );
      esValido = false;
    } else {
      limpiarError("mensaje");
    }

    // --- SI TODO ESTÁ PERFECTO ---
    if (esValido) {
      // Se muestra mensaje de éxito
      const mensajeExito = document.getElementById("mensaje-exito");
      mensajeExito.style.display = "block";

      // Reseteamos el formulario
      formulario.reset();

      // Se oculta el mensaje de éxito a los 5 segundos
      setTimeout(() => {
        mensajeExito.style.display = "none";
      }, 5000);
    }
  });

  // === 2. LIMPIEZA EN TIEMPO REAL ===
  // Borra el error apenas el usuario empieza a escribir

  let inputs = document.querySelectorAll(
    ".campo input, .campo select, .campo textarea"
  );

  inputs.forEach((input) => {
    input.addEventListener("input", function () {
      // Usamos el ID del input para saber qué error borrar
      // Ejemplo: si escriben en id="nombre", borramos id="error-nombre"
      limpiarError(input.id);
    });
  });

  // === FUNCIONES DE AYUDA ===

  function mostrarError(idInput, mensaje) {
    // 1. Mostrar texto rojo
    let spanError = document.getElementById("error-" + idInput);
    spanError.textContent = mensaje;

    // 2. Pintar borde rojo al input
    let input = document.getElementById(idInput);
    input.style.borderColor = "#D95386"; 
  }

  function limpiarError(idInput) {
    // 1. Borrar texto rojo
    let spanError = document.getElementById("error-" + idInput);
    if (spanError) {
      spanError.textContent = "";
    }

    // 2. Volver borde a gris original
    let input = document.getElementById(idInput);
    if (input) {
      input.style.borderColor = "#E6E6E6";
    }
  }
});
