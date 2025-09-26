//1. Tienes un array con las calificaciones de 10 estudiantes. Calcula el promedio de todas las calificaciones.
const calificaciones = [5, 3.5, 2, 3, 5, 4, 3, 4, 5, 2];
let suma = 0;
for (let i = 0; i < calificaciones.length; i++) {
    suma += calificaciones[i];
}
const promedio = suma / calificaciones.length;
console.log("El promedio de las calificaciones es: " + promedio);

//2. Dado un array de temperaturas registradas durante una semana, encuentra la temperatura máxima y mínima.
const temperaturas = [22, 25, 19, 30, 28, 21, 24];
let maxTemp = temperaturas[0];
let minTemp = temperaturas[0];
for (let i = 1; i < temperaturas.length; i++) {
    if (temperaturas[i] > maxTemp) {
        maxTemp = temperaturas[i];
    }
    if (temperaturas[i] < minTemp) {
        minTemp = temperaturas[i];
    }
}
console.log("La temperatura máxima es: " + maxTemp);
console.log("La temperatura mínima es: " + minTemp);

//3. Tienes un array con los colores favoritos de estudiantes.Cuenta cuántas veces aparece cada color.
const coloresFavoritos = ['azul', 'rojo', 'verde', 'azul', 'amarillo', 'rojo', 'azul'];
const conteoColores = {};
for (let i = 0; i < coloresFavoritos.length; i++) {
    const color = coloresFavoritos[i];
    if (conteoColores[color]) {
        conteoColores[color]++;
    } else {
        conteoColores[color] = 1;
    }
}
console.log("Conteo de colores favoritos: ", conteoColores);

//4. Dado un array de ventas mensuales de una tienda, encuentra cuántas ventas están por encima del promedio.
const ventasMensuales = [200, 450, 300, 600, 700, 400, 500];
let sumaVentas = 0;
for (let i = 0; i < ventasMensuales.length; i++) {
    sumaVentas += ventasMensuales[i];
}
const promedioVentas = sumaVentas / ventasMensuales.length;
let conteoPorEncimaPromedio = 0;
for (let i = 0; i < ventasMensuales.length; i++) {
    if (ventasMensuales[i] > promedioVentas) {
        conteoPorEncimaPromedio++;
    }
}
console.log("Número de ventas por encima del promedio: " + conteoPorEncimaPromedio);

//5. Tienes un array con las edades de un grupo de personas.Calcula la mediana (valor central cuando los datos están ordenados).
const edades = [25, 30, 22, 28, 35, 40, 29];
edades.sort((a, b) => a - b);
let mediana;
const mitad = Math.floor(edades.length / 2);
if (edades.length % 2 === 0) {
    mediana = (edades[mitad - 1] + edades[mitad]) / 2;
}
else {
    mediana = edades[mitad];
}
console.log("La mediana de las edades es: " + mediana);
