// Variáveis para o contador
let count = 0;

// Seleciona os elementos do DOM
const clickButton = document.createElement('button');
const clickCount = document.createElement('p');

// Define propriedades do botão
clickButton.textContent = 'Clique Aqui!';
clickButton.id = 'clickButton';
clickButton.style.padding = '15px 25px';
clickButton.style.fontSize = '1.2em';
clickButton.style.background = '#007BFF';
clickButton.style.color = 'white';
clickButton.style.border = 'none';
clickButton.style.borderRadius = '5px';
clickButton.style.cursor = 'pointer';
clickButton.style.transition = 'background 0.3s';

// Define propriedades do parágrafo
clickCount.id = 'count';
clickCount.textContent = 'Número de cliques: 0';
clickCount.style.fontSize = '1.1em';

// Adiciona o botão e o contador à seção de Motivação
const motivationSection = document.getElementById('motivacao');
motivationSection.appendChild(clickButton);
motivationSection.appendChild(clickCount);

// Adiciona um listener de eventos ao botão
clickButton.addEventListener('click', () => {
    count++; // Incrementa o contador
    clickCount.textContent = `Número de cliques: ${count}`; // Atualiza a exibição do contador

    // Mensagens personalizadas em marcos
    if (count === 5) {
        alert('Você já clicou 5 vezes! Continue!');
    } else if (count === 10) {
        alert('Ótimo! 10 cliques!');
    } else if (count === 20) {
        alert('Uau! Você é um clicador profissional com 20 cliques!');
    }
});

// Adiciona efeitos ao botão ao passar o mouse
clickButton.addEventListener('mouseover', () => {
    clickButton.style.background = '#0056b3'; // Azul escuro ao passar o mouse
});

clickButton.addEventListener('mouseout', () => {
    clickButton.style.background = '#007BFF'; // Retorna ao azul original
});
