//Convertí una temperatura en grados Celsius a Fahrenheit. Mostrá el resultado con un mensaje como "25°C son 77°F".
//ºF = (ºC × 1.8) + 32
const celsius = prompt("Ingrese la temperatura en grados Celsius:");
const fahrenheit = (celsius * 1.8) + 32;
console.log(`${celsius}°C son ${fahrenheit}°F`);