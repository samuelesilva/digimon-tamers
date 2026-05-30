const botoes = document.querySelectorAll('.botoes button');
const telaConectando = document.getElementById('conectando');
const containerInicio = document.querySelector('.container-inicio');
const infoDigimon = document.getElementById('info-digimon');

// Banco de dados dos seus Digimons
const dados = {
    "Guilmon": { 
        img: "img/guilmon.png",
        desc: "Tipo: dinossauro.<br>Parceiro: Takato Matsuki<br>Atributo: Vírus.<br>Nível: Novato.<br> Habilidades: Bola de fogo, Quebra-rochas. "
     },
    "Renamon": { 
        img: "img/renamon.png", 
        desc: "Tipo: Raposa.<br>Parceiro: Rika Nonaka<br>Atributo: Dados<br>Nível: Novato.<br>Habilidades: Cartas de poder, Chute de diamante." 
    },
    "Terriemon": { 
        img: "img/terriemon.png", 
        desc: "Tipo: Coelho.<br>Parceiro: Henry Wong<br>Atributo: Vacina<br>Nível: Novato.<br>Habilidades: Tornado, Disparo terrier." 
    }
};

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const nome = botao.innerText;
        
        // 1. Mostra o carregando
        telaConectando.style.display = 'flex';

        setTimeout(() => {
            // 2. Esconde o carregando e o menu inicial
            telaConectando.style.display = 'none';
            containerInicio.style.display = 'none';

            // 3. Preenche e mostra as informações
            document.getElementById('nome-digimon').innerText = nome;
            document.getElementById('img-digimon').src = dados[nome].img;
            document.getElementById('desc-digimon').innerHTML = dados[nome].desc;
            infoDigimon.style.display = 'block';
        }, 2000);
    });
});

// Função para voltar ao início
function voltar() {
    infoDigimon.style.display = 'none';
    containerInicio.style.display = 'flex';
}