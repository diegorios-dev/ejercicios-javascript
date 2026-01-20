// 5. Simulador de sueldo con bonus y retenciones
// Pedile al usuario:
// Su sueldo base (prompt)
// Si tiene bonus (sí o no)
// Si tiene hijos (sí o no)
// Lógica:

// Si tiene bonus, sumá un 10% al sueldo.
// Si tiene hijos, restá un 5% por aporte familiar.
// Luego, aplicá un 15% de retención final al total.
// Mostrá el sueldo neto con un mensaje como: Tu sueldo final es $38.250

const sueldoBase = Number(prompt("¿Cuál es tu sueldo base?"));
const tieneBono = prompt("¿Tiene bonus (sí o no)?");
const tieneHijos = prompt("¿Tiene hijos (sí o no)?");

const restaAporteFamiliar = (sueldoBase) => { return sueldoBase - (sueldoBase * 0.05)}
const sumaAporteFamiliar = (sueldoBase) => { return sueldoBase + (sueldoBase * 0.10) }
const retenciónFinal = (sueldoBase) => { return sueldoBase - (sueldoBase * 0.15)}

let total = 0;
let sueldo = 0;

if(tieneBono === "si"){
    
    sueldo = sumaAporteFamiliar(sueldoBase)

    if(tieneHijos  === "si"){
        sueldo = restaAporteFamiliar(sueldo);
    }
    
    total = retenciónFinal(sueldo)

    if(total > 0){
        console.log(`tu sueldo final es ${total}`)
    }else{
        console.log(`algo salio mal en las cuentas`)
        console.log("llega la cuenta de sueldo de esta forma" . sueldo)   
        console.log("llega el sueldo base" . sueldoBase)   
    }

}
