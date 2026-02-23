// Um array é uma lista que pode armazenar vários valores

let frutas = ["Maçã", "Banana", "Uva"];

console.log(frutas[2]);
console.table(frutas);

frutas.push("Morango");
console.log(frutas);
console.table(frutas);

// remove a última posição
frutas.pop(0);
console.table(frutas);

// remover a posição indicada (splice)
// frutas.splice(1)
// console.table(frutas);

// Crie um array chamado "Animais" e adicione três animais

let animais = ["Andorinha", "Cavalo-Marinho", "Papagaio"]
console.table(animais);
animais.push("Mico-Leão-Dourado", "Cobra", "Arraia")
console.table(animais);