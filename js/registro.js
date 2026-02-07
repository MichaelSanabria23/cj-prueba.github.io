document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const inputs = this.querySelectorAll("input[required]");
    let valid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            valid = false;
            input.style.borderColor = "#7A0F14";
        } else {
            input.style.borderColor = "#B5B5B5";
        }
    });

    if (!valid) {
        alert("Por favor complete todos los campos obligatorios.");
        return;
    }

    alert("Registro enviado correctamente (simulación).");
});
