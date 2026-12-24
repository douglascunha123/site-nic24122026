/* Edite os títulos, as frases e os caminhos aqui. Local e data são opcionais. */
const memoryDetails = [
  ["01.jpg","No meio da música","No meio de tanta gente e de tanta música, seu sorriso foi a minha parte favorita.","Três pessoas sorrindo em um estádio durante um show."],
  ["02.jpg","Um beijo sob as luzes","As luzes estavam vermelhas, mas eu só tinha olhos para você.","Um beijo sob luzes vermelhas à noite."],
  ["03.jpg","Chapéus verdes","A gente colocou esses chapéus e, sinceramente, acho que formamos uma dupla irresistível.","Duas pessoas usando chapéus verdes."],
  ["04.jpg","Nosso arraiá","Com chapéu de palha e girassol, até o meu coração entrou na quadrilha.","Trajes de festa junina e um girassol."],
  ["05.jpg","Sol, areia e você","Se eu puder escolher uma companhia para todos os dias de praia, já sabe quem vai comigo.","Duas pessoas de chapéu na praia."],
  ["06.jpg","Nas mãos do mundo","De braços abertos naquela mão gigante, eu só queria guardar a sensação de estar ali com você.","Duas pessoas de braços abertos sobre uma escultura de mão."],
  ["07.jpg","Perto de você","Tem algo no seu jeito de chegar pertinho que sempre faz o resto do mundo esperar.","Retrato de duas pessoas junto a uma parede de tijolos."],
  ["08.jpg","Pelo caminho","Com capacetes e esse céu enorme, até a estrada parecia uma aventura nossa.","Duas pessoas de capacete em um passeio ao ar livre."],
  ["09.jpg","Deitados no mundo","Até olhando o mundo de cabeça para baixo eu continuo achando você linda.","Duas pessoas sorrindo, vistas de cima junto ao chão."],
  ["10.jpg","A torre acesa","A torre brilhava ao fundo, e eu ganhei a melhor vista quando você sentou ao meu lado.","Casal sentado diante da Torre Eiffel iluminada."],
  ["11.jpg","Azul em nós","Seu azul e meu sorriso combinaram direitinho. Aliás, a gente combina bem demais.","Retrato ao ar livre com uma blusa azul."],
  ["12.jpg","Sob o arco","Entre o arco e o céu azul, ainda bem que coube mais uma foto nossa.","Duas pessoas sob um arco monumental."],
  ["13.jpg","Sob a cúpula","Olhar para cima naquela cúpula foi bonito. Olhar para você de pertinho foi ainda melhor.","Duas pessoas em um interior com cúpula ornamentada."],
  ["14.jpg","De costas, juntos","De costas um para o outro e com a torre ao fundo, seguimos sendo uma ótima dupla.","Duas pessoas sentadas de costas diante da Torre Eiffel."],
  ["15.jpg","Luzes da noite","No meio das luzes da noite, seu sorriso conseguiu chamar toda a minha atenção.","Retrato noturno diante de um letreiro iluminado."],
  ["16.jpg","Fachada de pedra","Aquelas torres de pedra renderam uma bela foto, mas seu sorriso roubou a cena.","Duas pessoas diante de uma catedral de pedra."],
  ["17.jpg","Jardins à vista","Com aqueles jardins ao fundo e você no meu abraço, eu não precisava de mais nada naquele instante.","Duas pessoas abraçadas diante de jardins geométricos."],
  ["18.jpg","Um beijo no jardim","Você de véu, um beijo na bochecha e um cenário que parecia saído de um conto. Difícil superar.","Beijo na bochecha diante de um edifício com torres."],
  ["19.jpg","No alto da cidade","A vista lá de cima tinha concorrência: esse seu sorriso de óculos escuros.","Duas pessoas de óculos diante de uma basílica."],
  ["20.jpg","No pátio dourado","No meio daquele pátio e dos detalhes dourados, adorei ter você ao meu lado para explorar tudo.","Duas pessoas em um pátio com portão dourado."],
  ["21.jpg","Véu ao vento","Seu véu, aquele céu azul e a gente juntinho. Essa foto merece um lugar especial no meu coração.","Retrato com véu diante de um edifício de conto de fadas."],
  ["22.jpg","Diante do castelo","Se existe um castelo perfeito para uma foto nossa, acho que encontramos.","Duas pessoas diante de um castelo colorido."],
  ["23.jpg","Passeio entre jardins","Mesmo com o céu nublado, você deixou aquele passeio cheio de luz.","Duas pessoas diante de jardins e fontes sob céu nublado."],
  ["24.jpg","Um castelo e nós","O sol apareceu atrás do castelo bem na hora de iluminar nossa foto. Que sorte a minha.","Duas pessoas com luz do sol e um castelo ao fundo."],
  ["25.jpg","Sorrisos no parque","Entre torres e detalhes de parque, seu sorriso foi minha atração favorita.","Retrato em um parque com uma torre decorativa."],
  ["26.jpg","Café e croissant","Você com croissant na mão e eu com café: nossa dupla matinal merece bis.","Duas pessoas com um croissant e uma bebida."],
  ["27.jpg","Debaixo do arco","Mais uma vez sob aquele arco, e mais uma vez eu querendo ficar pertinho de você.","Retrato de duas pessoas sob um arco ornamentado."],
  ["28.jpg","Palácio ao fundo","O palácio tinha detalhes de sobra, mas foi esse sorriso de batom vermelho que eu guardei.","Duas pessoas diante de um palácio ornamentado."],
  ["29.jpg","Paris à noite","A torre iluminada e você no meu abraço. Se eu pudesse repetir uma noite, essa estaria na lista.","Retrato noturno diante da Torre Eiffel."],
  ["30.jpg","Aos pés da torre","Olhar para cima já dava frio na barriga. Ter você ao meu lado deixou tudo melhor.","Duas pessoas sob a estrutura da Torre Eiffel."],
  ["31.jpg","Entre nuvens e torre","Com aquele céu dramático e a torre atrás, a estrela da foto ainda era você.","Retrato diante da Torre Eiffel sob nuvens."],
  ["32.jpg","Água de coco","Chapéus, água de coco e nossas caras de férias. Acho que acertamos em cheio.","Duas pessoas de chapéu bebendo água de coco."],
  ["33.jpg","A luz do entardecer","A torre começava a brilhar no entardecer, e eu queria que aquele abraço durasse mais.","Duas pessoas diante da torre ao entardecer."],
  ["34.jpg","Abraço de sol","Seu abraço veio por trás e eu abri o sorriso na hora. Quem não sorriria?","Abraço ao ar livre sob céu azul."],
  ["35.jpg","Elegância a dois","Você toda elegante e eu aqui tentando disfarçar o quanto fiquei encantado.","Retrato com roupas elegantes em um ambiente externo."],
  ["36.jpg","Um gesto de carinho","Tem gestos pequenos que viram lembranças enormes. Esse ficou guardado comigo.","Cena de pessoas sentadas em ambiente iluminado."],
  ["37.jpg","Mais uma de nós","Um último sorriso para fechar o álbum. Para a nossa história, eu ainda quero muitas páginas.","Retrato de duas pessoas sorrindo em ambiente interno."]
];
const memories = memoryDetails.map(([name, title, phrase, description]) => {
  return { name, path: "img/" + name, title, phrase, description, location: "", date: "" };
});

