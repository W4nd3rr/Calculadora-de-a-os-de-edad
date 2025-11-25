document.getElementById("Button").onclick = function() {
    let nombre = document.getElementById("Name-input").value;
    let añoNacimiento = parseInt(document.getElementById("Year-input").value);

    if (!nombre || isNaN(añoNacimiento)) {
        alert("Por favor complete ambos campos correctamente.");
        return;
    }

    if (añoNacimiento < 1900 || añoNacimiento > 2025) {
        alert("Por favor ingrese un año de nacimiento válido entre 1900 y 2024.");
    } else {
        let edad = 2025 - añoNacimiento;
        alert("Hola " + nombre + ", tienes " + edad + " años.");
    }
}
