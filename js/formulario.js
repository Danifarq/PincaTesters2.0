document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const resultado = document.getElementById("resultado");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        if (nombre === "" || email === "" || mensaje === "") {
            resultado.textContent = "⚠️ Por favor completá todos los campos.";
            resultado.style.color = "red";
            return;
        }

        const emailRegex = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            resultado.textContent = "⚠️ Ingresá un correo electrónico válido.";
            resultado.style.color = "red";
            return;
        }

        // Simulación de envío exitoso
        resultado.textContent = "✅ ¡Gracias por tu mensaje! Te responderemos pronto.";
        resultado.style.color = "green";
        form.reset();
    });
});