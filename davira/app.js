// Aguarda o carregamento do documento para adicionar os eventos
document.addEventListener('DOMContentLoaded', () => {
    
    const botaoAtualizar = document.getElementById('btn-atualizar');

    // Evento de clique para atualizar os dados de forma dinâmica
    botaoAtualizar.addEventListener('click', () => {
        
        // Simulação de captação de dados de sensores (sensores fictícios do projeto Agrinho)
        const novaUmidade = Math.floor(Math.random() * (80 - 55 + 1)) + 55; // Mantém entre 55% e 80%
        const novaTemperatura = Math.floor(Math.random() * (29 - 19 + 1)) + 19; // Mantém entre 19°C e 29°C
        
        // Captura o valor atual do crescimento, remove o " cm" e adiciona uma pequena fração de crescimento
        const elementoCrescimento = document.getElementById('crescimento');
        let crescimentoAtual = parseFloat(elementoCrescimento.innerText);
        let novoCrescimento = (crescimentoAtual + 0.3).toFixed(1);

        // Atualiza a interface gráfica do usuário com os novos valores
        document.getElementById('umidade').innerText = `${novaUmidade}%`;
        document.getElementById('temperatura').innerText = `${novaTemperatura}°C`;
        elementoCrescimento.innerText = `${novoCrescimento} cm`;

        // Pequena animação/aviso simulando a integração com o banco de dados do projeto
        console.log("Dados do 'Growth Pulse' sincronizados com sucesso.");
    });
});