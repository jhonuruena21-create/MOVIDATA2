

function registrarVehiculo() 
{
    let placa = document.getElementById("placa").value;
    let modelo = document.getElementById("modelo").value;
    let anio = document.getElementById("anio").value;

    if (placa && modelo && anio) {
        let lista = document.getElementById("historial");
        let item = document.createElement("li");
        item.textContent = "Vehículo: " + placa + " - " + modelo + " (" + anio + ")";
        lista.appendChild(item);

        alert("Vehículo registrado correctamente");
    } else {
        alert("Completa todos los campos");
    }
}
