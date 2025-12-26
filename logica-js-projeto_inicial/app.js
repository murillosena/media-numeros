//calcular media de numeros 

let soma = 0;
let quantidadeDeNumero = prompt('digite a quantidade de numeros');

for (let i = 1;i <= quantidadeDeNumero;i++) {
    let numbers = Number(prompt(`digite o ${i}º numero`));
    soma += numbers;
}

let resultado = soma / quantidadeDeNumero;
console.log(resultado);



