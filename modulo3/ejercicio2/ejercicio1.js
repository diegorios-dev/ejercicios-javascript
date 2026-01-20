// 1. Calculadora de daño

// Creá una función calcularDanio(ataque, defensa, critico) que reciba:

// ataque: poder del atacante
// defensa: defensa del rival (se resta al ataque para calcular el resultado)
// critico: booleano que duplica el daño si es true
// Si el resultado es menor a 0, debe devolver 0.

// calcularDanio(50, 30, true) // → 70

// ataque 50
// defensa 30
// true = doble de daño
// ataque 100 - 30 = 70

const dañoRecibido = (ataque, defensa, critico) => {
    
    let danio = 0;
    
    if(critico) {
        ataque = ataque * 2;
    }

    return () => {
        danio += ataque - defensa
        console.log(danio);
    }

}

const calcularDanio = dañoRecibido(50,30,true);
calcularDanio();