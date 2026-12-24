# Nic & Douglas — 365 dias de nós

Álbum interativo em HTML, CSS e JavaScript, com 37 fotografias locais. A sequência é controlada por botões ou pelas setas do teclado. A surpresa aparece após a última lembrança e o encerramento.

## Executar

Abra `index.html` no navegador. Não há instalação, servidor obrigatório ou dependências externas.

Para usar um servidor local, pode-se executar na pasta do projeto:

    npx http-server . -p 8080

Esse comando requer Node.js e pode baixar o pacote caso ele não esteja instalado. Abra o endereço local exibido pelo comando.

## Fotografias e frases

1. Coloque a foto em img/, com um nome como 38.jpg.
2. Acrescente uma linha à lista memoryDetails em js/memories.js, com nome do arquivo, título, frase e descrição acessível.
3. A ordem da lista determina a ordem do álbum. Para excluir uma lembrança, remova sua linha. Para substituir a foto, mantenha o nome ou atualize a linha.
4. O mapeamento ao final do arquivo permite preencher os campos opcionais location e date ou personalizar o caminho.

A quantidade exibida acompanha o cadastro. Navegadores não podem listar automaticamente os arquivos de uma pasta estática no GitHub Pages. Fotos novas precisam ser cadastradas.

As frases foram preparadas a partir da observação visual das imagens. Não foi usado reconhecimento facial. Os campos podem ser editados livremente.
## Música

A lista musicTracks em js/config.js define a ordem das faixas em assets/musica/. A cada entrada ou recarga da página, a próxima faixa da lista é selecionada. Depois da última, a sequência volta à primeira. A seleção é guardada no armazenamento local do navegador.

Ao abrir o álbum, a faixa selecionada começa a tocar em volume de 25% e se repete até ser desligada. Avançar ou voltar nas fotos mantém a mesma faixa. O botão de música permite ligar e desligar a reprodução. Se o navegador bloquear a reprodução automática, toque nesse botão.

Para alterar a ordem, edite musicTracks. Se o armazenamento local estiver bloqueado, a primeira faixa será usada a cada entrada.
## GitHub Pages

1. Crie um repositório e envie os arquivos do projeto, incluindo `img/`, `css/`, `js/`, `assets/` e `index.html`.
2. Nas configurações do repositório, abra Pages e selecione a publicação a partir da branch desejada, na pasta raiz.
3. Aguarde a publicação e abra o endereço fornecido pelo GitHub.

Os caminhos são relativos e funcionam em subpastas. Fotos publicadas em um repositório público ficam acessíveis ao público. Confira a privacidade antes de publicar.

## Análise com IA

A preparação utilizou inspeção visual das fotos e frases escritas previamente. O site não envia fotos a serviços externos e não contém chaves de API.

Para novos lotes, utilize uma ferramenta multimodal autorizada fora do site, revise as descrições e atualize o cadastro. Uma integração automática exigiria um serviço intermediário próprio para manter credenciais privadas e autorização para enviar as fotos. Nunca coloque chaves no JavaScript público.

## Estrutura

- `index.html` — telas e elementos acessíveis.
- `css/style.css` — identidade visual e layouts responsivos.
- `css/animations.css` — transições e suporte a movimento reduzido.
- `js/memories.js` — cadastro das lembranças.
- `js/app.js` — navegação, carregamento e controles.
- `js/easter-egg.js` — animação da surpresa final.
- `js/config.js` — configuração da música.


## Verificação local

Com Node.js instalado, execute:

    node tests/run.cjs

O teste verifica os arquivos JPEG, frases únicas, sequência, retorno e encerramento.

