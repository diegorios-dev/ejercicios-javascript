// 6. Clasificador de clientes premium
// Pedile al usuario:

// Cantidad de compras que hizo este mes
// Monto total gastado
// Condiciones:

// Es cliente "Premium" si hizo más de 10 compras y gastó más de $100.000
// Es "Regular" si hizo al menos 5 compras o gastó más de $50.000
// En otro caso, es "Básico"
// Mostrá un mensaje como: Cliente Premium: gracias por tu fidelidad!!

const cantComprasMensuales = Number(prompt("¿que cantidad de compras hiciste este mes?"));
const montoGastado = Number(prompt("¿cuanto fue el monto gastado?"));

let tipoUsuario = "basico";
const sosClientePremium = cantComprasMensuales > 10 && montoGastado > 100000;
const sosClienteRegular = cantComprasMensuales < 10 || (montoGastado > 50000 && montoGastado < 100000);
const sosClienteBasico = cantComprasMensuales < 5;

if(sosClienteBasico){
    console.log("soy un usuario basico")
}else if (sosClienteRegular){
    console.log("soy un usuario regular")
}else if(sosClientePremium){
    console.log("soy un usuario premium")
}
