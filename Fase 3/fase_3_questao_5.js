function teste({ x = 10, y = 20 } = {}) {
  console.log(x + y);
}
teste({ x: 5 });
//Resposta B
//y usa o valor padrão 20 porque não foi informado