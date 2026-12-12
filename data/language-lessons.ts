import type { Grade } from "@/data/grades";
import { makeTopic, type Exercise, type Subject } from "@/data/lesson-builder";
import type { Topic } from "@/types/question";

type Lesson = [slug: string, title: string, description: string, lesson: string, example: string, hint: string, questions: Exercise[]];

function build(grade: Grade, subject: Subject, lessons: Lesson[]) {
  return lessons.map(([slug, title, description, lesson, example, hint, questions], index) =>
    makeTopic(grade, subject, index + 1, slug, title, description, lesson, example, hint, questions));
}

const portugues: Record<Grade, Topic[]> = {
  "1": build("1", "portugues", [
    ["letras-e-silabas", "Letras e sílabas", "Perceba com que letra e com que som a palavra começa.", "Fale a palavra devagar. Uma sílaba é um pedacinho sonoro que você pode marcar com uma palma.", "BOLA começa com B. Ao dizer BO-LA, você bate duas palmas.", "Fale a palavra em voz alta e preste atenção no primeiro pedaço.", [
      ["Qual palavra começa com a mesma letra de MALA?", "MESA", "PATO", "BOLA", "SALA", "MALA e MESA começam com M."],
      ["O que completa CA + __ para formar CASA?", "SA", "PA", "LA", "TA", "A primeira sílaba é CA. Junte SA para dizer CA-SA."],
      ["Quantas sílabas tem a palavra SAPATO?", "3", "1", "2", "4", "Diga SA-PA-TO e bata uma palma por pedaço. São três sílabas."],
      ["Que letra aparece no fim de PATO?", "O", "P", "A", "T", "Lendo P-A-T-O da esquerda para a direita, O é a última letra."],
      ["Qual palavra rima com GATO?", "PATO", "GALO", "CASA", "GOTA", "GATO e PATO terminam com o mesmo som, ATO."],
    ]],
    ["primeiras-leituras", "Primeiras leituras", "Encontre quem, o quê e onde em frases curtas.", "Leia a frase inteira. Depois, ache a palavra que responde à pergunta. As letras maiúsculas também podem ajudar a ver onde começa a frase.", "LIA VIU O SOL. Se a pergunta for o que Lia viu, procure a resposta depois de VIU.", "Leia de novo e procure a palavra que vem perto da ação.", [
      ["Leia: \"BIA PEGOU A MALA.\"\nQuem pegou a mala?", "BIA", "LIA", "ANA", "RITA", "BIA aparece antes de PEGOU e é quem fez a ação."],
      ["Leia: \"O GATO ESTÁ NA CAIXA.\"\nOnde está o gato?", "NA CAIXA", "NA RUA", "NO SOFÁ", "NO PÁTIO", "O trecho NA CAIXA diz onde o gato está."],
      ["Leia: \"LEO VIU A LUA.\"\nO que Leo viu?", "A LUA", "O SOL", "O MAR", "A CHUVA", "A LUA vem depois de VIU e diz o que Leo observou."],
      ["Leia: \"NINA PULA CORDA.\"\nO que Nina faz?", "PULA CORDA", "JOGA BOLA", "LÊ UM LIVRO", "ANDA DE BICICLETA", "A ação aparece em PULA. CORDA completa o que Nina faz."],
      ["Leia: \"PASSEIO NA SEXTA.\"\nEm que dia será o passeio?", "SEXTA", "SEGUNDA", "TERÇA", "QUINTA", "A palavra SEXTA indica o dia combinado."],
    ]],
  ]),
  "2": build("2", "portugues", [
    ["letras-e-sons", "Letras e sons", "Observe como as letras se juntam nas palavras.", "Uma letra pode ter sons diferentes. Em caro, o r entre vogais tem som mais fraco. Em carro, usamos rr para o som forte entre as vogais.", "CARO tem um R. CARRO tem dois. Compare também careta e carreta.", "Diga as opções devagar e compare com uma palavra que você já conhece.", [
      ["Qual palavra tem o som forte do R entre vogais?", "carro", "caro", "pera", "farol", "O rr de carro representa o som forte entre a e o."],
      ["Que letras completam CA__O para dar nome a um veículo?", "RR", "R", "SS", "CH", "Carro se escreve com rr. Caro tem outro som e outro sentido."],
      ["Qual par tem o mesmo som no início?", "chuva e chave", "chuva e casa", "chave e gato", "gato e rato", "Chuva e chave começam com ch, que representa um som."],
      ["Qual palavra termina como pão?", "mão", "maçã", "anel", "chãozinho", "Mão e pão terminam em ão. Em chãozinho, o som final mudou."],
      ["Que palavra completa “O gato está no __” com a escrita correta?", "telhado", "teliado", "telado", "telahdo", "Em telhado, lh aparece junto e representa um som só."],
    ]],
    ["bilhetes-e-avisos", "Bilhetes e avisos", "Descubra para quem é a mensagem e o que ela pede.", "Um bilhete pode ter o nome de quem recebe a mensagem, um recado e a assinatura de quem escreveu. Um aviso informa algo a um grupo.", "“Vó, volto às cinco. Nina.” Nina escreveu o bilhete para a avó para informar a hora.", "Volte à primeira ou à última parte da mensagem. Observe nomes, horários e o pedido.", [
      ["Leia: \"Beto, sua bola está comigo. Lia.\"\nQuem escreveu?", "Lia", "Beto", "A professora", "O porteiro", "Lia aparece depois do recado, na assinatura."],
      ["Leia: \"Não pise na grama. As mudas são novas.\"\nO que o aviso pede?", "Evitar pisar na grama", "Colher as mudas", "Regar a grama", "Plantar de novo", "A primeira frase informa o cuidado a tomar."],
      ["Leia: \"Mamãe, guardei a chave na caixa azul. Caio.\"\nPara quem é o recado?", "Para a mãe de Caio", "Para Caio", "Para um vizinho", "Para a professora", "O bilhete começa com Mamãe, que é a pessoa chamada."],
      ["Leia: \"A biblioteca abre às 9h na terça-feira.\"\nO que o leitor consegue descobrir?", "O horário de abertura", "O preço dos livros", "Quem escreveu um livro", "Quantas pessoas chegaram", "O aviso informa que a biblioteca abre às 9h na terça."],
      ["Leia: \"Eva, traga o copo para o lanche. Raul.\"\nQual é o recado principal?", "Eva precisa levar um copo", "Raul perdeu o lanche", "Eva vendeu um copo", "Raul já tomou suco", "O pedido é traga o copo. O restante explica para que ele serve."],
    ]],
  ]),
  "3": build("3", "portugues", [
    ["narrativas", "Histórias e personagens", "Encontre o problema, as ações e o desfecho de uma história.", "Uma narrativa tem acontecimentos ligados. Observe quem enfrenta um problema, o que a pessoa faz e como a situação termina.", "Se Lia perdeu a chave e voltou por onde passou para encontrá-la, perder a chave é o problema e refazer o caminho é a tentativa de solução.", "Procure o que mudou entre o início e o fim.", [
      ["Leia: \"A pipa de Rui ficou presa na árvore. Ele chamou a avó, que ajudou a soltá-la.\"\nQual é o problema da história?", "A pipa ficou presa", "A avó esqueceu a pipa", "Rui comprou uma pipa", "A árvore caiu", "Ficar presa é o problema. Pedir ajuda à avó leva à solução."],
      ["Leia: \"Nina ouviu um latido, abriu o portão e viu Pingo.\"\nO que Nina fez logo depois de ouvir o latido?", "Abriu o portão", "Chamou Pingo", "Fechou o portão", "Correu para casa", "O texto apresenta as ações nesta ordem: ouvir, abrir e ver."],
      ["Leia: \"Rafa queria regar as plantas, mas o regador estava furado. Ele usou uma garrafa.\"\nComo Rafa resolveu o problema?", "Usou uma garrafa", "Trocou as plantas", "Guardou o regador cheio", "Esperou a chuva", "A garrafa foi usada no lugar do regador com furo."],
      ["Leia: \"O barco de papel ficou preso entre as pedras. Bia o puxou de volta com um galho.\"\nPara que Bia usou o galho?", "Para recuperar o barco", "Para fazer outro barco", "Para tirar água do riacho", "Para guardar as pedras", "Puxou de volta mostra que Bia usou o galho para recuperar o barco."],
      ["Leia: \"O bolo saiu torto. Mesmo assim, todos pediram mais uma fatia.\"\nO que o final sugere?", "As pessoas gostaram do bolo", "O bolo ficou sem recheio", "Todos queriam outro prato", "Ninguém comeu o bolo", "Pedir mais uma fatia é a pista de que gostaram."],
    ]],
    ["pontuacao", "Pontuação e diálogo", "Use sinais para marcar perguntas, pausas e falas.", "O ponto encerra uma frase. O ponto de interrogação marca perguntas. Em muitos textos, o travessão ajuda a mostrar quando alguém começa a falar.", "Em “— Você já chegou?”, o travessão abre a fala e o ponto de interrogação mostra a pergunta.", "Leia a frase como se a estivesse dizendo a alguém.", [
      ["Que sinal completa “Onde está meu caderno__”?", "?", ".", ",", ":", "A frase pede uma informação. O ponto de interrogação fecha a pergunta."],
      ["Qual sinal abre a fala em “— Posso brincar?”?", "Travessão", "Vírgula", "Ponto final", "Dois-pontos", "O sinal comprido no início é o travessão. Ele introduz a fala."],
      ["Qual escrita separa corretamente os itens do lanche?", "maçã, pão e suco", "maçã pão, e suco", "maçã? pão? e suco", "maçã pão suco", "A vírgula separa maçã de pão. O e liga o último item."],
      ["Que sinal combina com a surpresa em “Que susto__”?", "!", "?", ",", ":", "A exclamação pode indicar uma emoção forte, como a surpresa."],
      ["Qual versão tem duas frases completas?", "Saí cedo. Cheguei antes da aula.", "Saí cedo cheguei antes da aula.", "Saí. cedo cheguei antes da aula.", "Saí cedo cheguei. antes da aula.", "O ponto depois de cedo encerra a primeira ideia. Cheguei começa a segunda."],
    ]],
  ]),
  "4": build("4", "portugues", [
    ["textos-de-instrucao", "Instruções e etapas", "Acompanhe receitas e regras para descobrir o que fazer.", "Leia as etapas na ordem. Verbos como dobre, misture e coloque indicam ações, e expressões como antes e depois marcam a sequência.", "Em “Misture a farinha e, depois, adicione a água”, misturar vem primeiro.", "Marque mentalmente as palavras que indicam a ordem das ações.", [
      ["Leia: \"Lave a fruta. Depois, corte-a em pedaços.\"\nQual é a primeira etapa?", "Lavar a fruta", "Cortar a fruta", "Lavar os pedaços", "Comer a fruta", "Depois indica que o corte vem após a lavagem."],
      ["Leia: \"Para entrar no jogo, escreva seu nome e aguarde a sua vez.\"\nQual ação vem depois de escrever?", "Aguardar a vez", "Apagar o nome", "Trocar de jogo", "Chamar o próximo jogador", "Escreva e aguarde marcam as duas ações nessa ordem."],
      ["Leia: \"Separe um papel quadrado e dobre ao meio.\"\nQual material a instrução pede?", "Papel quadrado", "Papel redondo", "Cola branca", "Uma régua longa", "Papel quadrado é o material indicado na primeira parte."],
      ["Leia: \"Mantenha o pote fechado até a massa esfriar.\"\nQuando o pote pode ser aberto?", "Quando a massa esfriar", "Assim que a massa esquentar", "Antes de tampar", "Ao colocar a massa quente", "Até indica o momento em que a condição deixa de valer: a massa já esfriou."],
      ["Qual expressão indica algo que deve acontecer primeiro?", "Antes de acrescentar a água", "Depois de acrescentar a água", "Assim que terminar de mexer", "Por fim", "Antes estabelece que uma ação precisa ocorrer primeiro."],
    ]],
  ]),
  "5": build("5", "portugues", [
    ["fato-e-opiniao", "Fato e opinião", "Separe afirmações verificáveis de avaliações pessoais.", "Um fato pode ser conferido por observação, dados ou documentos. Uma opinião apresenta uma avaliação ou preferência. Um texto pode trazer os dois.", "“A biblioteca abriu às 9h” é verificável. “A biblioteca é linda” expressa uma avaliação.", "Pergunte se é possível conferir a afirmação ou se ela depende de gosto ou avaliação.", [
      ["Qual frase apresenta uma opinião?", "A feira foi a melhor do bairro.", "A feira aconteceu no sábado.", "A feira começou às 8h.", "A feira teve dez barracas.", "Melhor expressa uma comparação avaliada por quem escreve."],
      ["Qual informação pode ser conferida por contagem?", "A plateia tinha 38 pessoas.", "O filme foi maravilhoso.", "A sala era muito bonita.", "A melhor cena veio no final.", "É possível contar as pessoas ou verificar o registro de presença."],
      ["Leia: \"A equipe venceu por 2 a 1. Na minha opinião, foi um jogo emocionante.\"\nQue trecho contém um dado verificável?", "A equipe venceu por 2 a 1.", "Na minha opinião", "Foi um jogo emocionante.", "Emocionante", "O placar pode ser conferido no registro da partida."],
      ["Qual palavra sinaliza avaliação em “O passeio foi incrível”?", "incrível", "passeio", "foi", "o", "Incrível mostra como a pessoa avaliou a experiência."],
      ["Que fonte ajudaria a verificar quantos livros chegaram à biblioteca?", "O registro das entregas", "A opinião de quem gosta de ler", "Uma propaganda de outro bairro", "Um poema sobre livros", "O registro pode informar o número de livros entregues."],
    ]],
    ["conectivos", "Conectivos e sequência", "Entenda como as frases indicam causa, contraste e resultado.", "Palavras como porque, mas e por isso ajudam a ligar ideias. Porque costuma explicar um motivo. Mas introduz contraste. Por isso indica uma consequência.", "“O ônibus atrasou, por isso cheguei depois do início.” Chegar atrasado foi uma consequência.", "Troque mentalmente o conectivo e veja se a relação entre as ideias muda.", [
      ["Leia: \"Queria ir ao parque, mas começou a chover.\"\nQue relação mas estabelece?", "Contraste", "Lista", "Causa", "Lugar", "A chuva contrasta com o desejo de ir ao parque."],
      ["Qual palavra completa melhor “Fechei a janela __ o vento estava forte”?", "porque", "mas", "ou", "depois", "Porque apresenta o motivo de fechar a janela."],
      ["Leia: \"O time treinou bastante, por isso melhorou.\"\nQual é a consequência?", "O time melhorou", "O time treinou", "O jogo foi cancelado", "O treino foi adiado", "Por isso introduz a consequência do treino."],
      ["Qual opção liga duas ações em ordem?", "Primeiro lave as mãos, depois prepare o lanche.", "Lave as mãos porque o lanche estava pronto.", "Prepare o lanche, mas lave as mãos.", "Lanche ou mãos?", "Primeiro e depois marcam uma sequência temporal."],
      ["Qual conectivo acrescenta uma segunda informação em “O livro tem mapas __ fotografias”?", "e", "mas", "porque", "portanto", "E liga dois elementos que se somam: mapas e fotografias."],
    ]],
  ]),
  "6": build("6", "portugues", [
    ["argumentacao", "Opinião e argumentos", "Identifique a ideia defendida e as razões que a sustentam.", "A ideia defendida é a tese. Os argumentos dão motivos para aceitá-la. Verifique se cada motivo tem relação com a tese e se pode ser sustentado.", "Se a tese é ampliar a biblioteca, o aumento de empréstimos é uma evidência relevante.", "Separe o que a pessoa quer defender das razões que ela apresenta.", [
      ["Leia: \"A escola deveria ampliar a biblioteca, pois os empréstimos dobraram neste mês.\"\nQual é a tese?", "A escola deveria ampliar a biblioteca.", "Os empréstimos diminuíram.", "A biblioteca fechou por um mês.", "Os livros deveriam custar menos.", "A primeira parte apresenta a proposta que o texto defende."],
      ["Qual evidência apoia melhor a abertura de um bicicletário?", "Uma pesquisa indica que muitos alunos vão de bicicleta.", "A quadra foi pintada de azul.", "É sexta-feira.", "A biblioteca tem livros novos.", "O modo como alunos chegam à escola tem relação direta com o uso do bicicletário."],
      ["Leia: \"Devemos plantar árvores no pátio porque elas criam sombra.\"\nQual é o argumento?", "As árvores criam sombra.", "O pátio é maior que a sala.", "Devemos retirar as árvores.", "A escola trocou de prédio.", "A parte introduzida por porque explica o motivo da proposta."],
      ["Qual pergunta ajuda a avaliar “todo mundo quer mudar o horário”?", "Quantas pessoas foram ouvidas e como?", "Que cor tem a parede?", "Quantas letras tem a frase?", "O texto tem ponto final?", "Perguntar pela amostra ajuda a saber se a conclusão representa as pessoas interessadas."],
      ["Qual é uma objeção à proposta de trocar todos os livros impressos por digitais?", "Algumas famílias têm acesso limitado à internet.", "Arquivos digitais podem ser pesquisados.", "Uma pessoa pode carregar vários arquivos.", "Um texto digital pode aumentar a fonte.", "A limitação de acesso apresenta um problema real para a proposta."],
    ]],
    ["coesao", "Referências no texto", "Rastreie a quem ou a quê palavras como ele, ela e isso se referem.", "Pronomes e expressões podem retomar ideias anteriores. Volte uma ou duas frases e substitua a retomada pelo termo original para conferir o sentido.", "“O rio transbordou. Isso fechou a ponte.” Isso retoma o transbordamento.", "Leia também a frase anterior antes de decidir o que a expressão retoma.", [
      ["Leia: \"Carla encontrou o mapa e o guardou na mochila.\"\nO que Carla guardou?", "O mapa", "A mochila", "Carla", "O caminho", "O pronome o retoma o mapa, objeto que Carla encontrou."],
      ["Leia: \"A luz acabou durante a apresentação. Isso atrasou o espetáculo.\"\nO que isso retoma?", "A falta de luz durante a apresentação", "O ingresso do espetáculo", "A troca de apresentador", "O fim do espetáculo", "Isso retoma um acontecimento inteiro da frase anterior."],
      ["Leia: \"As meninas trouxeram sementes. Elas vão plantá-las amanhã.\"\nO que las retoma?", "As sementes", "As meninas", "Amanhã", "O vaso", "Em plantá-las, las ocupa o lugar de as sementes."],
      ["Qual reescrita deixa claro que o caderno pertence a Bia?", "Joana entregou a Bia o caderno de Bia.", "Joana entregou seu caderno a Bia.", "Bia recebeu um caderno dela.", "Joana entregou o caderno à menina.", "Dizer de Bia elimina a dúvida sobre a dona do caderno."],
      ["Leia: \"O tamanduá procurou formigas. O animal usou a língua comprida.\"\nA expressão o animal retoma quem?", "O tamanduá", "As formigas", "A língua", "Quem escreveu", "O animal substitui o nome tamanduá e mantém o assunto da frase."],
    ]],
  ]),
  "7": build("7", "portugues", [
    ["noticia-e-reportagem", "Notícia e reportagem", "Leia títulos, identifique fontes e compare fatos com comentários.", "Uma notícia informa um acontecimento. Uma reportagem pode aprofundá-lo, ouvindo fontes e trazendo contexto. A abertura costuma resumir quem, o quê, quando e onde.", "“Alunos plantam 50 mudas na praça na terça-feira” resume participantes, ação, lugar e tempo.", "Nas primeiras linhas, procure o acontecimento e depois veja de onde vieram as informações.", [
      ["Qual título informa um acontecimento sem apresentar uma opinião?", "Escola inaugura horta comunitária na sexta-feira", "A horta mais incrível de todas", "Toda escola precisa de uma horta já", "O pior pátio finalmente mudou", "O título informa a inauguração e o dia, sem expressar uma avaliação pessoal."],
      ["Leia: \"A feira recebeu 300 visitantes, de acordo com a organização.\"\nA quem o dado é atribuído?", "À organização da feira", "Aos visitantes", "Ao leitor", "À direção da escola", "De acordo com indica de onde veio o número informado."],
      ["Que informação está faltando em “Estudantes realizaram a exposição na sexta-feira”?", "Onde a exposição ocorreu", "Quem realizou a exposição", "O que foi realizado", "Em que dia ocorreu", "O trecho informa quem, o quê e quando, mas não indica o lugar."],
      ["Qual recurso pode aprofundar uma reportagem sobre falta de água?", "Comparar dados de chuva e entrevistar fontes diferentes", "Repetir o título no fim", "Trocar o tamanho das letras", "Colocar a opinião do repórter como se fosse um dado", "Dados e fontes diversas ajudam a investigar causas e impactos."],
      ["Qual frase sinaliza que a informação ainda depende de confirmação?", "Segundo os organizadores, o total ainda está sendo conferido.", "O relatório final registrou 200 pessoas.", "O evento começou às oito horas.", "A equipe publicou a lista completa.", "Ainda está sendo conferido informa que o dado não está fechado."],
    ]],
    ["efeitos-de-sentido", "Linguagem figurada", "Interprete comparações, metáforas e exageros em contexto.", "Uma imagem figurada aproxima ideias. O sentido depende do trecho. Se alguém diz que uma notícia voou, pode estar indicando que ela se espalhou depressa.", "“A sala virou um forno” descreve calor intenso por comparação implícita.", "Leia o trecho todo e descubra que característica a imagem destaca.", [
      ["Leia: \"Quando o recreio começou, a sala virou um formigueiro.\"\nO que a imagem sugere?", "Muita movimentação", "Presença de um forno", "Uma infestação confirmada", "Silêncio absoluto", "Formigueiro evoca movimento intenso de muitas pessoas."],
      ["Qual frase usa comparação explícita?", "O céu estava escuro como carvão.", "O céu era de carvão.", "O céu escureceu.", "O céu tinha nuvens.", "Como introduz a comparação entre o céu e o carvão."],
      ["Leia: \"Já te liguei mil vezes hoje!\"\nQual é o efeito mais provável de mil vezes?", "Intensificar a ideia de repetição", "Indicar uma contagem exata", "Informar o horário", "Explicar o motivo da ligação", "O número funciona como exagero para destacar as muitas tentativas."],
      ["Leia: \"O vento sussurrava entre as folhas.\"\nQue efeito o verbo sussurrar cria?", "Sugere o som leve do vento", "Explica a velocidade exata do vento", "Mostra alguém falando alto", "Afirma que as folhas falam", "Ao dar ao vento uma ação humana, o texto evoca um som baixo."],
      ["Leia: \"As palavras dele foram um balde de água fria no nosso entusiasmo.\"\nQual foi o efeito das palavras?", "Diminuíram o entusiasmo", "Aumentaram o calor", "Molharam as pessoas", "Aceleraram os preparativos", "A expressão indica que os comentários desanimaram o grupo."],
    ]],
  ]),
  "8": build("8", "portugues", [
    ["verificacao", "Verificação de fontes", "Leve em conta autoria, data, evidência e contexto.", "Antes de compartilhar uma afirmação, encontre a publicação original, confira a data e compare o que ela diz com fontes independentes. Uma imagem verdadeira pode circular fora de contexto.", "Uma foto de enchente antiga pode ser verdadeira e, ainda assim, não mostrar a enchente de hoje.", "Procure a origem do dado e veja se ele sustenta a conclusão.", [
      ["Uma foto viral diz mostrar a sua cidade hoje. Qual é a melhor primeira verificação?", "Buscar a publicação original e comparar data e lugar", "Contar quantos emojis aparecem", "Ver se a foto está em alta resolução", "Descobrir quem a recebeu primeiro na turma", "A origem pode revelar onde e quando a imagem foi feita."],
      ["Que dado deixa “80% preferem estudar à tarde” mais verificável?", "O número de participantes e como foram escolhidos", "O fundo do gráfico", "O apelido de quem repassou a mensagem", "Quantas vezes a frase foi copiada", "Sem a amostra e o método, é difícil saber o alcance desse percentual."],
      ["Um site cita um estudo. O que ajuda a avaliar se a conclusão do site é fiel?", "Ler o estudo citado e comparar a conclusão", "Ler só o título do site", "Compartilhar e esperar respostas", "Ver quantos anúncios aparecem", "A fonte original permite identificar exageros ou interpretações erradas."],
      ["Dois perfis repetem a mesma informação a partir de um único post. O que isso mostra?", "Há duas repetições, mas uma só origem conhecida", "Há duas confirmações independentes", "O dado virou oficial", "A origem ficou automaticamente mais recente", "Uma segunda cópia se apoia na mesma fonte. Ela não acrescenta uma verificação independente."],
      ["Qual título merece atenção por contradizer o texto abaixo dele?", "“Risco acabou” em texto que relata apenas redução do risco", "“Feira começa às nove” em texto que confirma esse horário", "“Chuva diminui” em texto que descreve menos chuva", "“Pesquisa prevê aumento” em texto que diz que o aumento é uma projeção", "Reduzir o risco e eliminar o risco são conclusões diferentes."],
    ]],
    ["efeitos-de-escolha", "Escolhas de palavras", "Compare como títulos e descrições orientam a leitura.", "Quem escreve pode destacar aspectos diferentes do mesmo fato. Verbos e adjetivos ajudam a produzir efeitos de certeza, dúvida ou avaliação.", "“A medida reduziu o gasto” e “A medida pode reduzir o gasto” atribuem graus distintos de certeza.", "Compare o que é afirmado com o que aparece apenas como possível.", [
      ["Qual frase apresenta previsão com menor grau de certeza?", "O preço pode cair no mês que vem.", "O preço caiu no mês passado.", "A loja registrou queda de 5%.", "O preço está em R$ 20 hoje.", "Pode indica possibilidade. As demais frases apresentam afirmações sobre fatos."],
      ["Qual palavra avalia o projeto em “O projeto ousado começou hoje”?", "ousado", "projeto", "começou", "hoje", "Ousado dá uma avaliação do projeto, além do fato de ele ter começado."],
      ["Qual verbo indica que a autora expressou dúvida?", "questionou", "confirmou", "atestou", "comprovou", "Questionou sinaliza que a afirmação foi posta em discussão."],
      ["Leia: \"Apenas 20 estudantes participaram.\"\nQue efeito apenas produz?", "Apresenta 20 como uma quantidade baixa", "Apresenta 20 como número aproximado", "Diz que exatamente 20 faltaram", "Define o horário da atividade", "Apenas orienta o leitor a considerar 20 uma participação pequena."],
      ["Qual versão evita afirmar uma intenção que não foi comprovada?", "A loja aumentou os preços nesta semana.", "A loja decidiu prejudicar clientes.", "A loja quis enganar moradores.", "O responsável desejava causar prejuízo.", "A primeira frase descreve a mudança do preço sem atribuir um motivo sem evidências."],
    ]],
  ]),
  "9": build("9", "portugues", [
    ["pontos-de-vista", "Pontos de vista em debate", "Compare teses, critérios e evidências em uma discussão.", "Textos com posições diferentes podem partir do mesmo fato. Para compará-los, identifique a tese de cada um, o critério que ele valoriza e as evidências que usa.", "Um texto pode defender ônibus elétricos pela redução da poluição local e outro questionar o custo inicial da frota.", "Descubra primeiro qual critério cada autor está usando.", [
      ["Leia: \"Um texto defende mais ciclovias para reduzir o trânsito. Outro pede cuidado com a perda de espaço para ônibus.\"\nQual diferença aparece?", "Um destaca o trânsito geral, o outro destaca o espaço do transporte coletivo.", "Os dois discutem preços de bicicleta.", "Os dois negam que existam ônibus.", "Um trata de escola, o outro de saúde.", "Os textos avaliam a mesma proposta sob critérios diferentes."],
      ["Qual argumento responde a “a biblioteca fecha cedo para quem estuda à tarde”?", "Ampliar o horário em dois dias permitiria que essa turma pegasse livros.", "Trocar a cor da fachada é urgente.", "Os livros da sala têm capas de várias cores.", "A biblioteca existe há 30 anos.", "A resposta enfrenta diretamente o problema de acesso por horário."],
      ["Leia: \"O grupo aceitou o projeto, embora tenha pedido mudanças no cronograma.\"\nQual é a relação introduzida por embora?", "Concessão", "Causa", "Adição simples", "Finalidade", "Embora destaca uma ressalva que convive com a decisão de aceitar o projeto."],
      ["Qual evidência ajuda a comparar duas propostas de economia de água?", "Medições do consumo antes e depois em condições comparáveis", "A quantidade de palavras de cada proposta", "O número de cores do anúncio", "A fama de quem publicou primeiro", "Medidas comparáveis permitem verificar a redução associada a cada proposta."],
      ["Qual frase reconhece uma ressalva sem abandonar a tese?", "Apesar do custo inicial, a troca pode valer pela economia ao longo dos anos.", "A troca vale e ninguém pode discordar.", "Nenhum custo foi previsto ou discutido.", "O custo inicial torna qualquer análise impossível.", "A frase admite a dificuldade inicial e explica por que a tese permanece defensável."],
    ]],
    ["intertextualidade", "Textos em diálogo", "Reconheça citações, paráfrases, paródias e mudanças de contexto.", "Um texto pode retomar outro para reforçar, questionar ou brincar com uma ideia. Uma citação reproduz palavras. Uma paráfrase reapresenta o sentido com outra redação.", "Ao escrever “Quem espera sempre alcança... o ônibus seguinte”, o texto transforma um provérbio conhecido para criar humor.", "Compare a ideia e as palavras de cada versão. Veja o que a mudança faz o leitor perceber.", [
      ["Leia: \"O aviso diz: ‘Feche a torneira enquanto ensaboa as mãos.’\"\nComo essa fala foi retomada?", "Por citação direta", "Por paródia", "Por resumo sem fala", "Por comparação implícita", "As palavras aparecem reproduzidas e demarcadas por aspas."],
      ["Qual opção é uma paráfrase de “A chuva interrompeu a partida”?", "O jogo parou por causa da chuva.", "A partida começou com a chegada do sol.", "A chuva foi interrompida pelo jogo.", "O jogo terminou antes de chover.", "A redação muda, mas a causa e a ação permanecem as mesmas."],
      ["Em “Mais vale um livro na mão que dois na tela”, qual é o efeito de adaptar um provérbio?", "Reaproveitar uma estrutura familiar para criar outro sentido", "Apagar qualquer relação com textos anteriores", "Reproduzir cada palavra do provérbio", "Informar um dado de uma pesquisa", "A forma reconhecível evoca o provérbio, enquanto as trocas criam uma nova ideia."],
      ["Ao citar só metade de uma frase, o que ajuda a evitar distorção?", "Ler o que veio antes e depois e manter o sentido original", "Retirar palavras até a citação virar o contrário", "Trocar quem disse a frase", "Ignorar o assunto do texto", "O contexto pode trazer condições ou ressalvas essenciais para interpretar a fala."],
      ["Uma tirinha troca “tempo é dinheiro” por “tempo é leitura”. O que o diálogo com o ditado permite?", "Comparar o valor dado à leitura com o valor dado ao dinheiro.", "Provar que toda leitura é paga.", "Acrescentar dados sobre o preço dos livros.", "Demonstrar que os ditados têm autoria conhecida.", "A troca de palavras faz o leitor pensar na diferença entre as duas prioridades."],
    ]],
  ]),
};

const ingles: Partial<Record<Grade, Topic[]>> = {
  "6": build("6", "ingles", [
    ["rotina", "Rotina e apresentações", "Identifique pessoas, horários e ações em pequenos textos.", "No presente simples, I e we podem vir com verbos como study e play. Em frases afirmativas com he, she e it, o verbo costuma mudar, como em studies e plays.", "“Lia studies in the morning.” Lia estuda de manhã.", "Procure quem realiza a ação e palavras familiares, como school, morning e after.", [
      ["Leia: \"I am Rosa. I study in the morning and play after school.\"\nQuando Rosa estuda?", "De manhã", "À tarde", "À noite", "Depois da escola", "In the morning quer dizer de manhã."],
      ["Leia: \"Hi! My name is Leo. I am eleven.\"\nQual é a idade de Leo?", "11 anos", "10 anos", "12 anos", "9 anos", "Eleven é o número 11."],
      ["Qual frase indica que Davi estuda de manhã?", "Davi studies in the morning.", "Davi plays after school.", "Davi sleeps in the morning.", "Davi studies at night.", "Studies significa estuda. In the morning indica de manhã."],
      ["Leia: \"The library opens at seven.\"\nQual horário aparece no aviso?", "7 horas", "6 horas", "8 horas", "9 horas", "At seven indica às sete horas."],
      ["Qual pergunta pede o nome da pessoa?", "What is your name?", "Where are you from?", "How old are you?", "What time is it?", "A pergunta “What is your name?” significa “Qual é seu nome?”."],
    ]],
  ]),
  "7": build("7", "ingles", [
    ["relatos", "Relatos no passado", "Identifique o que aconteceu e em que ordem.", "Em relatos, yesterday e last week marcam tempo passado. Muitos verbos regulares terminam em -ed. Outros mudam de forma, como go → went.", "“We visited the museum yesterday.” Nós visitamos o museu ontem.", "Busque as palavras de tempo e os verbos. Then costuma marcar o passo seguinte.", [
      ["Leia: \"Ana went to the park yesterday.\"\nPara onde Ana foi?", "Para o parque", "Para a biblioteca", "Para casa", "Para a escola", "Went to the park quer dizer foi ao parque."],
      ["Em “We played football last week”, o que last week indica?", "Na semana passada", "Na próxima semana", "Todas as semanas", "Hoje à tarde", "Last week localiza a ação na semana anterior."],
      ["Leia: \"First, I opened the box. Then, I read the letter.\"\nQual ação ocorreu primeiro?", "Abrir a caixa", "Ler a carta", "Escrever a carta", "Fechar a caixa", "First indica a primeira ação. Opened the box é abriu a caixa."],
      ["Qual frase indica que eles visitaram o museu ontem?", "They visited the museum yesterday.", "They visit the museum every year.", "They will visit the museum tomorrow.", "They are visiting the museum now.", "Visited e yesterday localizam a visita no passado."],
      ["Leia: \"I didn't watch the film, but I read the book.\"\nO que a pessoa fez?", "Leu o livro", "Viu o filme", "Escreveu o livro", "Assistiu à série", "Didn't watch indica que não viu. Read the book indica que leu o livro."],
    ]],
  ]),
  "8": build("8", "ingles", [
    ["planos-e-comparacoes", "Planos e comparações", "Leia mensagens sobre planos, escolhas e diferenças.", "Be going to pode indicar um plano. Em comparações, formas como smaller than e more expensive than dizem como uma coisa se compara a outra.", "“The bus is cheaper than the train.” O ônibus é mais barato que o trem.", "Marque mentalmente going to, than e as palavras de tempo.", [
      ["Leia: \"We're going to meet at the museum on Sunday.\"\nQual é o plano?", "Encontrar-se no museu no domingo", "Encontrar-se na escola no sábado", "Visitar o museu hoje de manhã", "Sair do museu na segunda", "Going to meet indica o plano. On Sunday informa o dia."],
      ["Leia: \"My new bike is lighter than my old bike.\"\nO que a comparação indica?", "A bicicleta nova é mais leve.", "A bicicleta antiga é mais leve.", "As duas têm o mesmo peso.", "A bicicleta nova é mais cara.", "Lighter than significa mais leve que."],
      ["Em “The red bag is bigger than the blue bag”, qual bolsa é maior?", "A vermelha", "A azul", "As duas", "Nenhuma", "A red bag aparece antes de is bigger than e é a maior."],
      ["Qual convite propõe estudar amanhã?", "Are you going to study with us tomorrow?", "Did you study yesterday?", "Do you study every day?", "Are you studying now?", "Tomorrow é amanhã. Going to apresenta a ideia de estudar depois."],
      ["Leia: \"The library is quieter than the cafeteria, so we are going to study there.\"\nPor que o grupo escolheu a biblioteca?", "Porque ela é mais silenciosa.", "Porque ela vende lanche.", "Porque ela fecha mais cedo.", "Porque ela fica mais longe.", "Quieter than indica que a biblioteca é mais silenciosa que a lanchonete."],
    ]],
  ]),
  "9": build("9", "ingles", [
    ["conselhos-e-condicoes", "Conselhos e condições", "Interprete instruções, recomendações e consequências.", "Should costuma indicar conselho. Must indica uma exigência ou obrigação. If introduz uma condição que ajuda a entender quando algo pode acontecer.", "“If you share a link, you should check the source.” Se compartilhar um link, você deve conferir a fonte.", "Distinga o que é recomendado, o que é exigido e o que só vale sob uma condição.", [
      ["Leia: \"You should check the date before sharing the article.\"\nQual é o conselho?", "Conferir a data antes de compartilhar.", "Compartilhar sem abrir a notícia.", "Trocar a data do artigo.", "Apagar todos os artigos antigos.", "Should check apresenta a recomendação de conferir a data."],
      ["Qual frase estabelece uma regra obrigatória?", "All visitors must sign in.", "You could visit us later.", "You may want to sign in.", "We sometimes sign in.", "Must apresenta a entrada no registro como exigência."],
      ["Leia: \"If it rains, the match will move indoors.\"\nEm que condição muda o local do jogo?", "Se chover", "Se fizer sol", "Se a partida atrasar", "Se houver muitos espectadores", "If it rains significa se chover."],
      ["Qual frase apresenta uma sugestão para economizar água?", "You should turn off the tap while brushing your teeth.", "You must keep the tap open at all times.", "You are opening the tap now.", "The tap was open yesterday.", "Should turn off significa que se recomenda fechar a torneira."],
      ["Leia: \"If the link looks suspicious, don't open it.\"\nO que a instrução orienta?", "Evitar abrir o link quando ele parecer suspeito.", "Abrir todos os links recebidos.", "Enviar o link a toda a turma.", "Apagar o histórico a cada visita.", "If marca a condição e don't open it indica a ação a evitar."],
    ]],
  ]),
};

export const languageLessons = { portugues, ingles };
