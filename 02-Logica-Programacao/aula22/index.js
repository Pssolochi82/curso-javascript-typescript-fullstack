/* 
Operadores Lógicos
&& -> AND -> E -> Todas as expressões precisam ser verdadeira para retomar True
|| -> OR -> OU
! -> NOT -> NÃO
*/

const expressaoAnd = true && true && true && true;
const expressaoOr = false || false || false || false;

const usuario = 'Palmira'; // form usuario digitou
const senha = '123456';    // form usuario digitou

//                       True                       False  
const vaiLogar = usuario === 'Palmira' && senha === '12345';
console.log(vaiLogar);
