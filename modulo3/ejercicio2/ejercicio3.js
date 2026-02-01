// 3. Batalla Pokémon
// Creá una función batalla(atacante, defensor, ataque, poder, defensa, critico) que use las función calcularDanio del ejercicio 1.

// La función debe mostrar:

// El mensaje del ataque. Ver formato en el ejemplo
// Si el enemigo quedó derrotado (si el daño fue ≥ 50) o sigue en pie.

//batalla("Pikachu", "Meowth", "Impactrueno", 70, 20, false);

// Resultado esperado:
// ¡Pikachu usó Impactrueno contra Meowth! Causó 50 de daño.
// ¡Meowth ha sido derrotado!


function printBatalla(atacante,ataque,defensor,calculoDanio){

    console.log(`${atacante} usó ${ataque} contra ${defensor}! Causó ${calculoDanio} de daño.`);

    if (calculoDanio >= 50) { 
        console.log("¡Meowth ha sido derrotado!"); 
    } else {
        console.log("¡Meowth sigue en pie!"); 
    }

}

function calcularDanio (ataque, defensa, critico) {

    let danio = 0;
    
    if(critico) {
        ataque = ataque * 2;
    }

    function calcularDaño() {

        danio = ataque - defensa;

        if(danio < 0){
            return 0
        }
        
        return danio
    }

    return calcularDaño;
}


function batalla(atacante, defensor, ataque, poder, defensa, critico){

    const danioCausado = calcularDanio(poder, defensa, critico);

    let danio = danioCausado();

    printBatalla(atacante,ataque,defensor,danio);
    
}


batalla("Pikachu", "Meowth", "Impactrueno", 70, 20, false);