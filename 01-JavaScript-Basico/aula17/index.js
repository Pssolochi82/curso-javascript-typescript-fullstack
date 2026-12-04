// Vamos ver algumas maneira de criar funções
/*
function saudacao(nome) {
    return `Bom dia ${nome}!`;
}
const variavel = saudacao('Luiz');
console.log(variavel);
*/

/*function soma(x, y) {
    const resultado = x + y;
    return resultado; // tudo que estiver abaixo de um return, não é mais executado, porque é um função de finalização.
}
console.log(soma(2, 2));
console.log(soma(2, 4));
console.log(soma(2, 10));
*/

//const raiz = function (n) {
//    return n ** 0.5;
//};

const raiz = n => n ** 0.5; //também podemos usar a função dessa maneira, ela funciona igualzinha.


console.log(raiz(9));
console.log(raiz(16));
console.log(raiz(25));