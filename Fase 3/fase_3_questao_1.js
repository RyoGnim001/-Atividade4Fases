const usuario = { nome: "Ana", idade: 28, cidade: "SP" };
const { nome, ...resto } = usuario;
console.log(nome, resto);
//Resposta A
//O desestruturador separa a propriedade nome.
//  O operador ...resto cria um novo objeto com as demais propriedades.