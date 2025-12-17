const numeros = [1, 2, 3, 4, 5];
const [a, , b, ...c] = numeros;
console.log(a, b, c);
//Resposta A
//O segundo valor é ignorado, b recebe o terceiro e c guarda o restante