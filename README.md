# Calculadora de Nível do Herói 🛡️

Este projeto é um script simples em **Node.js** que calcula o nível de um herói com base no número de vitórias e derrotas informadas pelo usuário.

## 📌 Como Funciona
O programa:
1. Solicita ao usuário o número de **vitórias** e **derrotas**.
2. Calcula o **saldo** de partidas (vitórias - derrotas).
3. Define o **nível** do herói de acordo com a quantidade de vitórias.
4. Exibe o resultado no console.

### Tabela de Níveis
| Vitórias Máximas | Nível |
|------------------|-------|
| ≤ 10             | Ferro |
| ≤ 20             | Bronze |
| ≤ 50             | Prata |
| ≤ 80             | Ouro |
| ≤ 90             | Diamante |
| ≤ 100            | Lendário |
| > 100            | Imortal |

## 🚀 Como Executar
1. Certifique-se de ter o **Node.js** instalado.
2. Salve o código em um arquivo, por exemplo: `rankeadas.js`.
3. No terminal, execute:
```bash
node rankeadas.js
```
4. Informe o número de vitórias e derrotas quando solicitado.

## 🛠 Tecnologias Utilizadas
- **JavaScript** (Node.js)
- **readline** para entrada de dados pelo terminal

## 📄 Licença
Este projeto é de uso livre para estudos e modificações.
