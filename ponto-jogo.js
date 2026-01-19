import entradaDados from "readline-sync";

// Programa de Pontuação do Jogo

// Entrada de dados fronecida pelo o usuário
let pontos = entradaDados.questionInt(
  "Digite a pontuacao inicial do jogador: ",
);

// Variável para armazenar o resultado final
let resultado = "";

// Menu de opções para o usuário
console.log("Menu de ações: ");
console.log("1 - Vitória");
console.log("2 - Derrota");
console.log("3 - Bônus");
console.log("4 - Penalidade");

// Solicita a ação do usuário
let acao = entradaDados.questionInt("Escolha uma acao de 1 ate 4: ");

// Estrutura de controle para determinar a ação e atualizar a pontuação
switch (acao) {
  case 1: //Vitória
    pontos += 3;

    if (pontos >= 15) {
      resultado = "Jogador em nível AVANÇADO";
    } else {
      resultado = "Jogador em nível INTERMEDIÁRIO";
    }
    break;

  case 2: //Derrota
    pontos -= 2;

    if (pontos <= 5) {
      resultado = "Jogador em nível INICIANTE";
    } else {
      resultado = "Jogador ainda competitivo";
    }
    break;

  case 3: //Bônus
    pontos++;

    if (pontos === 11) {
      resultado = "Bônus aplicado com sucesso";
    } else {
      resultado = "Pontuação atualizada";
    }
    break;

  case 4: //Penalidade
    pontos--;

    if (pontos <= 0) {
      resultado = "Game Over";
    } else {
      resultado = "Penalidade aplicada";
    }
    break;

  default:
    resultado = "Ação inválida";
    break;
}

// Evita pontuação negativa
if (pontos < 0) {
  pontos = 0;
}

console.log("\n" + resultado);
console.log("Pontuação atual: " + pontos);
