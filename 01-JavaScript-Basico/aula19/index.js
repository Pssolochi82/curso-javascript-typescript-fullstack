/*Valores primitivos e valores por referência, ver as diferenças entre si.
Primitivos são(imutáveis) - string, number, boolean, undefined, null (bigint, symbol) - valores copiados

Referência (mutável) - array, object, function - Passados por referência
*/

//let nome = 'Palmira';
//nome = 'Solochi'; // Criamos a variavel com o dado primitivo e modificamos, não estamos a mudar o valor primitivo, estamos a trocar o valor da variavel
//console.log(nome[1]);// A númeração a serve para indicar a posição da letra que queremos que apareça

let a = [1, 2, 3];
let b = a;
let c = b;

console.log(a, b);

a.push(4);
console.log(a, b);

b.pop();
console.log(a, b);

a.push('Palmira');
console.log(c);

