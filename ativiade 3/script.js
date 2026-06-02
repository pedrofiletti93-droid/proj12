const numeros = [5, 10, 23, 40, 55, 60, 72, 80, 95, 100, 12, 30, 45, 50, 7];

console.log("Vetor completo:", numeros);
console.log("Posições com valores múltiplos de 10:");

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 10 === 0) {
        console.log(`-> Posição: ${i} (Valor: ${numeros[i]})`);
    }
}