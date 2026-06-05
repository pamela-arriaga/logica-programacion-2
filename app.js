let celsius; //se almacena la tem ingresada por el usuario

do {
    celsius = Number(prompt("Ingresa la temperatura en °C para convertirla a °F y °K")); //la temp. ingresada por el usuario, se convierte a numero con Number()
    
    //Not a Number
    if (isNaN(celsius)) {
        alert("ERROR!!!");
    }

} while (isNaN(celsius)); //verifica si el valor ingresado por el usuario NO ES UN NUMERO: si NO es un numero true, si SÍ es un numero false

let resultadoF = (celsius * 1.8) + 32;
let resultadoK = celsius + 273.15;

alert(`La conversión de ${celsius}°C:
Grados °F: ${resultadoF.toFixed(2)} °F
Grados °K: ${resultadoK.toFixed(2)} °K`);