//Atividade 1 - Simulador de conversor de moedas (converter)
const valor = 350.2050
console.log("Valor: ", valor.toFixed(2)
)
//Formato em moeda real e euro (cotação dólar: R$ 5.20)  (cotação euro : R$ 5.70))
console.log("Valor em dólar: ", (valor / 5.20).toLocaleString('en-US', { style: 'currency', currency: 'USD' }))
console.log("Valor em euro: ", (valor / 5.70).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' }))

//Atividade 2 - Acesso ao Clube (verificação)
let pessoa = {
    nome: "Xiruzinho",
    idade: 97,
    associado: true,
    comResponsavel: false
}
let podeEntrar = (pessoa.idade >= 18 && pessoa.associado)
    ? "Sim, pode entrar!"
    : (pessoa.idade < 18 && pessoa.comResponsavel)
        ? "Sim, pode entrar com um responsável!"
        : "Não pode entrar!";

console.log(podeEntrar);

//Atividade 3 - Notas da escola
let aluno = {
    nome: "Zezinho",
    nota1: 4.5,
    nota2: 1.5,
    nota3: 8.0
}
let media = (aluno.nota1 + aluno.nota2 + aluno.nota3) / 3;
let resultado = (media >= 7)
    ? `Parabéns ${aluno.nome}, você foi aprovado com a média ${media.toFixed(2)}!`
    : `Que pena ${aluno.nome}, você foi reprovado com a média ${media.toFixed(2)}.`;
console.log(resultado);
