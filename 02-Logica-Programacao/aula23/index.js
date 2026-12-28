/*
&& -> false && true -> false " o valor mesmo"
|| -> true && false -> vai retornar "o valor verdadeiro"

*/

/*function falaOi () {
    return 'Oi';
}

const vaiExecutar = false;

console.log(vaiExecutar && falaOi());
*/

const a = 0;
const b = null;
const c = false;
const d = false;
const e = NaN;

console.log(a || b || 'Joãozinho' || c || d || e);