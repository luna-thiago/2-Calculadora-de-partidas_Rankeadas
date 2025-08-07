const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcularRankeadas(vitorias, derrotas) {
  const saldo = vitorias - derrotas;

  const niveis = [
    { limite: 10, nome: "Ferro" },
    { limite: 20, nome: "Bronze" },
    { limite: 50, nome: "Prata" },
    { limite: 80, nome: "Ouro" },
    { limite: 90, nome: "Diamante" },
    { limite: 100, nome: "Lendário" },
    { limite: Infinity, nome: "Imortal" }
  ];

  const nivel = niveis.find(n => vitorias <= n.limite).nome;

  return `O Herói tem saldo de **${saldo}** e está no nível **${nivel}**`;
}

rl.question("Digite o número de vitórias: ", (vitoriasInput) => {
  rl.question("Digite o número de derrotas: ", (derrotasInput) => {
    const vitorias = parseInt(vitoriasInput);
    const derrotas = parseInt(derrotasInput);

    const resultado = calcularRankeadas(vitorias, derrotas);
    console.log(resultado);

    rl.close();
  });
});

