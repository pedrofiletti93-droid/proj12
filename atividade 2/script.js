const idadesSete = [18, 32, 21, 27, 15, 40, 25];

console.log("Vetor de idades:", idadesSete);
console.log("Posições com pessoas com mais de 25 anos:");

for (let i = 0; i < idadesSete.length; i++) {
    if (idadesSete[i] > 25) {
        console.log(`-> Encontrado na posição: ${i} (Idade: ${idadesSete[i]})`);
    }
}