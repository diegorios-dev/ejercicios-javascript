
// 4. Validador de ingreso a un club secreto

// Pedile al usuario su edad y si conoce la "palabra clave".

// Solo puede ingresar si:

// Tiene 21 años o más
// Y escribió exactamente "snorlax" como palabra clave
// Mostrá un mensaje acorde:

const edad = parseInt(prompt("¿Cuál es tu edad?"));


if(edad >= 21){
    const palabraClave = prompt("¿Cuál es la palabra clave?");
    if(palabraClave == "snorlax"){
        console.log("Paso con la palabra clave y la edad")
    }
}else{
        console.log("No sos mayor de edad")
}