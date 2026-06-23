// Pega o botão principal que abre e fecha a área escondida.
const botaoChamada = document.querySelector("#botao-chamada");

// Pega a área onde ficam a tabela e o formulário.
const areaRespostas = document.querySelector("#area-respostas");

// Verifica se o botão e a área existem antes de criar a ação.
if (botaoChamada && areaRespostas) {
    // Quando o usuário clica no botão, a área aparece ou desaparece.
    botaoChamada.addEventListener("click", () => {
        // Confere se a área já está aberta.
        const estaAberto = !areaRespostas.classList.contains("escondido");

        // Mostra ou esconde a área da tabela e do formulário.
        areaRespostas.classList.toggle("escondido");

        // Muda a posição da seta quando abre ou fecha.
        botaoChamada.classList.toggle("aberto");

        // Atualiza a informação de acessibilidade do botão.
        botaoChamada.setAttribute("aria-expanded", String(!estaAberto));
    });
}
