const matriz = [ [1, 2], [3, 4], [5, 6] ];
const [, [, y], ...resto] = matriz;
console.log(y, resto);
//Resposta B
//O primeiro elemento é ignorado ([1, 2])

//No segundo elemento ([3, 4]), y recebe 4

//resto guarda os elementos restantes da matriz  [[5, 6]]