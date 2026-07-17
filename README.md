# Projeto Digimon Tamers

<img src="img/banner.png" alt="Banner">

Bem-vindo ao **Digimon Tamers**, uma aplicação interativa que permite aos usuários explorar informações detalhadas sobre Digimons parceiros da série Digimon Tamers.

## 🚀 Sobre o Projeto

Este projeto é uma interface web simples e responsiva que exibe os perfis de Guilmon, Renamon e Terriemon. Ao selecionar um Digimon, o usuário é levado a uma tela de carregamento simulada antes de visualizar os detalhes do personagem escolhido.

---

## ⚙️ Como Utilizar o Projeto

Para visualizar o projeto e interagir com as funcionalidades, siga os passos abaixo:

1. **Abra o Projeto:**
   - Certifique-se de que todos os arquivos (`index.html`, `style.css`, `script.js`) e a pasta `img/` estejam no mesmo diretório.
   - Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, etc.).

2. **Interface Principal:**
   - Ao carregar a página, você verá o logotipo "Digimon Tamers" e três botões correspondentes aos Digimons: **Guilmon**, **Renamon** e **Terriemon**.

3. **Interação:**
   - Clique no botão do Digimon desejado.
   - Uma **tela de carregamento** (`conectando.gif`) aparecerá por 2 segundos para simular a conexão com o servidor.
   - Após o carregamento, a tela mudará automaticamente para exibir:
     - A imagem do Digimon.
     - Suas informações técnicas (Tipo, Parceiro, Atributo, Nível e Habilidades).

4. **Voltar ao Início:**
   - Dentro da tela de informações de qualquer Digimon, clique no botão **Voltar** para retornar à tela de seleção inicial e escolher outro personagem.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica da página.
- **CSS3:** Estilização com uso de Flexbox, media queries e efeitos de transição/hover.
- **JavaScript:** Lógica de manipulação do DOM para alternância de telas e carregamento de dados.

## 📂 Estrutura de Arquivos

```text
/
├── index.html         # Estrutura principal
├── style.css          # Estilização
├── script.js          # Lógica da aplicação
└── img/               # Imagens e ativos visuais
    ├── logo.png
    ├── guilmon.png
    ├── renamon.png
    ├── terriemon.jpg
    ├── digital-num.jpg
    └── conectando.gif