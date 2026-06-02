
const idades = [20, 25, 30, 18, 42, 22, 35, 50];
let soma = 0;

for (let i = 0; i < idades.length; i++) {
    soma += idades[i];
}

const media = soma / idades.length;

console.log("Idades cadastradas:", idades);
console.log(`A média de idade das pessoas é: ${media.toFixed(1)} anos.`);