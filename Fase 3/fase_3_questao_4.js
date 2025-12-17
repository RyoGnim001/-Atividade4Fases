const base = { a: 1, b: 2 };
const extra = { b: 3, c: 4 };
const combinado = { ...base, ...extra };
console.log(combinado);
//Resposta B
//As propriedas são sobreecritas pelo spread