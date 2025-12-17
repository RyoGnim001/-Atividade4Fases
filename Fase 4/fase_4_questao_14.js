const arr = [1, 2, 3];
const func = ([x, ...resto], y = [...resto, x]) => {
  return y;
};
console.log(func(arr));
//Resposta A
//x = 1 , resto = [2, 3] , y usa o valor padrão [...resto, x]