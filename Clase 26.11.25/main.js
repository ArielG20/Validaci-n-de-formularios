/*function validateUserAndPass() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    // Verificar si el usuario y la contraseña son válidos
    if (username === "admin" && password === "1234") {
      //window.location.href = "validar.html";
      alert("Inicio de sesión exitoso. ¡Bienvenido!");
      // Aquí puedes redirigir al usuario a otra página o realizar otras acciones.
    } else {
      alert("Usuario o contraseña incorrectos. Inténtalo nuevamente.");
    }
  }
*/

/**
       * 1. VALIDACIÓN DE CAMPOS
       * Realiza la validación de los tres campos (Usuario/Email, Contraseña, Teléfono)
       * usando expresiones regulares (Regex).
       */
function validateLogin() {
    var userEmail = document.getElementById("userEmail").value;
    var password = document.getElementById("password").value;
    var phone = document.getElementById("phone").value;

    // --- EXPRESIONES REGULARES ---

    // 1) Validación de Contraseña: Exactamente 4 caracteres (cualquier letra o dígito)
    const passwordRegex = /^[A-Za-z0-9]{4}$/;

    // 2) Validación de Correo Electrónico
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // 3) Validación de Teléfono La Paz: +591 seguido de 8 dígitos
    // El patrón fijo es +591 y los 8 dígitos (ej: +59112345678)
    const phoneRegex = /^\+591\s?\d{8}$/;

    // --- VERIFICACIÓN DE CADA CAMPO ---

    if (!emailRegex.test(userEmail)) {
      alert("Error: El usuario debe ser una dirección de correo electrónico válida.");
      return; // Detiene la función
    }

    if (!passwordRegex.test(password)) {
      alert("Error: La contraseña debe tener exactamente 4 caracteres (letras/números).");
      return; // Detiene la función
    }

    if (!phoneRegex.test(phone)) {
      alert("Error: El número de teléfono debe ser válido para La Paz (+591 seguido de 8 dígitos).");
      return; // Detiene la función
    }

    // Si todas las validaciones son correctas, simulamos un inicio de sesión
    // NOTA: La validación 'admin'/'1234' es solo un ejemplo estático y NO debe usarse en producción.
    if (userEmail === "test@mail.com" && password === "1234") {
      // Si es válido, se redirige (como en tu ejemplo)
      window.location.href = "validar.html"; 
    } else {
      // Si es válido, pero las credenciales estáticas son incorrectas
       alert("Credenciales incorrectas. Inténtalo de nuevo.");
    }
  }

  /**
   * 4. FUNCIÓN PARA MOSTRAR/OCULTAR CONTRASEÑA
   * Cambia el atributo 'type' del input de 'password' a 'text' y viceversa.
   */
  function togglePasswordVisibility() {
    const passwordInput = document.getElementById("password");
    const toggleIcon = document.getElementById("toggleIcon");

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleIcon.textContent = "🙈"; // Icono de ocultar
    } else {
      passwordInput.type = "password";
      toggleIcon.textContent = "👁️"; // Icono de mostrar

    }
  }