document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const mensaje = document.getElementById("mensaje");

    if (email === "" || password === "") {
        mensaje.textContent = "❌ Debes completar todos los campos";
        mensaje.style.color = "red";
    } else {
        mensaje.textContent = "✅ Login correcto (simulado)";
        mensaje.style.color = "green";
    }
});
