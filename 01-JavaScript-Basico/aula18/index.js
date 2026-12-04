// Vamos falar sobre Objetos.

/*const pessoa1 = { // Essa meneira de criar objetos, daria mais trabalho se estivessemos a crair 100 nomes, vamos aprender uma maneira mais simples e didatica.
    nome: 'Palmira',
    sobrenome: 'Solochi',
    idade: 41
};

const pessoa2 = {
    nome: 'Raphael',
    sobrenome: 'Domingos',
    idade: 10
};

console.log(pessoa1.nome);
console.log(pessoa1.sobrenome);
*/

/*function criaPessoa (nome, sobrenome, idade) {
    return{nome, sobrenome, idade,};
}
const pessoa1 = criaPessoa('Palmia', 'Solochi', 41);
const pessoa2 = criaPessoa('Délcia', 'Solochi', 22);
const pessoa3 = criaPessoa('Juelson', 'Solochi', 18);
const pessoa4 = criaPessoa('Raphael', 'Solochi', 10);

console.log(pessoa1.nome, pessoa2.nome, pessoa3.nome);
*/

const pessoa1 = {
    nome: 'Palmira',
    sobrenome: 'Solochi',
    idade: 40,

    fala() {
        console.log(`A minha idade atual é ${this.idade}.`);
    },

    incrementaIdade() {
        this.idade++;
    }
};

pessoa1.fala();
pessoa1.incrementaIdade();
pessoa1.fala();
pessoa1.incrementaIdade();
pessoa1.fala();