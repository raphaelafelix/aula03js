// Crie um array cores com três cores e mostre a segunda cor
let cores = ["Roxo", "Laranja", "Verde"];
console.log(cores[1]);

// Crie um array numeros com cinco números e mostre o primeiro e o último
let numeros = ["1", "2", "3", "4", "5" ];
console.log(numeros[0]);
console.log(numeros[4]);

// Crie um array frutas com duas frutas e adicione uma terceira
let frutas = ["Maracujá", "Laranja"];
frutas.push("Morango", "Uva");
console.table(frutas);

// Crie um array nomes com quatro nomes e remova o último
let nomes = ["Paulo", "Raphaela", "Helena", "Vitória"]
nomes.splice(3)
console.log(nomes)

// Crie um array times e mostre quantos itens ele possui
let times = ["Palmeiras", "Corinthians", "São Paulo", "Santos"]
console.table(times)

// Crie um array animais e percorra mostrando todos no console
let animais = ["Arraia", "Baleia Orca", "Água-Viva", "Cavalo-Marinho"]
console.table(animais)

// Crie um array carros e altere o segundo item
let carros = ["Uno", "Celta", "Creta", "Jeep"]
carros[1] = "Palio";
console.table(carros)

// Crie um array linguagens e verifique se contém "JavaScript"
let linguagens = ["Python", "JavaScript", "HTML", "CSS"]
let contem = linguagens[1] == "JavaScript";
console.log("O array de linguagens contém a linguagem JavaScript. Essa afirmação é falsa (false) ou verdadeira (true)?:  "+ contem)

// Crie um array valores e mostre a soma de todos os números 
let valores = [2, 4, 5, 7]
console.log(valores[0]+valores[1]+valores[2]+valores[3])

// Crie um array vazio tarefas, adicione três tarefas e exiba numeradas
let tarefas = []
tarefas.push("Lavar a louça", "Limpar a casa", "Varrer o quintal")
console.table(tarefas)