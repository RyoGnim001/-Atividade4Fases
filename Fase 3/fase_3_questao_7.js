const config = { tema: "escuro", fonte: "Arial", tamanho: 14 };
const { tema: modo, ...opcoes } = config;
console.log(modo, opcoes.fonte);
//Resposta A
//tema é renomeado para modo e o restante vai para opcoes