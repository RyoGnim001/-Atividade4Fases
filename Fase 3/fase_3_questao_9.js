const usuario = {
  nome: "Carlos",
  habilidades: ["JS", "Python", "SQL"]
};
const { habilidades: [h1, , h3] } = usuario;
console.log(h1, h3);
//Resposta A
//O desestruturador do array pega o primeiro e o terceiro elementos