// 2. Evolución de Pokémon
// Creá una función puedeEvolucionar(nombre, nivel) que reciba el nombre del Pokémon y su nivel.

// Reglas de evolución:

// Si es "Charmander" y nivel ≥ 16 → "Charmander evolucionó a Charmeleon"
// Si es "Bulbasaur" y nivel ≥ 15 → "Bulbasaur evolucionó a Ivysaur"
// Si es "Squirtle" y nivel ≥ 18 → "Squirtle evolucionó a Wartortle"
// En otro caso → "Todavía no puede evolucionar"


function puedeEvolucionar(nombre, nivel) {    
    
    const diccionario = {
        "Charmander" : { nivelEvolucion: 16 , evolucion : "Charmeleon"},
        "Bulbasaur" : { nivelEvolucion: 15 , evolucion : "Ivysaur"},
        "Squirtle" : { nivelEvolucion: 18 , evolucion : "Wartortle"}
    }

    const pokemon = diccionario[nombre]
    
    if(!pokemon){
        console.log("No esta el pokemon en el diccionario")
        return 
    }

    if(nivel >= pokemon.nivelEvolucion){
        console.log(nombre + "evolucionó a " + pokemon.evolucion)
    }else{
        console.log("todavía no puede evolucionar")
    }
    
} 

puedeEvolucionar("Charmander",15)