const arr = [1, 2, 3, 4, 5];
const resultado = arr
  .filter(n => n % 2 === 1)
  .map(n => n * 3)
  .reduce((acc, v) => acc + v, 10);

console.log(resultado);
//Valor 37
//O filter filtra apenas os numeros impares, o map multiplica os valores de cada elemento
//Por 3, e o reduce soma os valores a partir do 10