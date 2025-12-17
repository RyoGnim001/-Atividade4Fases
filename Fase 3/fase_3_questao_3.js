const pessoa = { nome: "Lucas", endereco: { cidade: "RJ", cep: "12345" } };
const { endereco: { cidade } } = pessoa;
console.log(cidade);
//Resposta A
//O desestruturador acessa diretamente a propriedade aninhada.