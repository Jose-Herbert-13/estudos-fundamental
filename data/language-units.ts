import { createUnits, planSubject } from "@/data/lesson-unit";
import type { Grade } from "@/data/grades";
import type { Topic } from "@/types/question";

export const portugueseUnits = planSubject("portugues", {
  "1": [
    [4, "listas-e-nomes", "Listas e nomes", "Escrita", "Produza listas curtas e separe palavras pelo espaço.",
      "Numa lista, cada item pode ficar em uma linha. Em uma frase, o espaço mostra onde termina uma palavra e começa outra.",
      "Numa lista do lanche, podemos escrever PÃO em uma linha e MAÇÃ na seguinte.", "Diga cada palavra e pense onde deixaria um espaço.", [
        ["Qual escrita separa as palavras?", "A BOLA ROLA", "ABOLA ROLA", "A BOLAROLA", "ABOLAROLA", "Um espaço separa A, BOLA e ROLA."],
        ["Qual lista serve para lembrar o material da escola?", "CADERNO, LÁPIS, BORRACHA", "BANANA, PÃO, UVA", "CAMISETA, MEIA, SAPATO", "MANHÃ, TARDE, NOITE", "Caderno, lápis e borracha são materiais usados na escola."],
        ["Quantas palavras há em O GATO PULA?", "3", "1", "2", "4", "O, GATO e PULA são três palavras separadas."],
        ["Para conferir um por um os objetos na mochila, como é fácil organizar a lista?", "Escrever um item em cada linha.", "Juntar todas as palavras sem espaços.", "Escrever só o título.", "Copiar a lista sem ler os itens.", "Uma linha por item facilita conferir cada objeto."],
        ["Qual palavra completa a lista de frutas: UVA, PERA, __?", "MAÇÃ", "SAPATO", "MESA", "BOLA", "Maçã é uma fruta, como uva e pera."],
      ], "Escreva ou desenhe três coisas que você levaria para um passeio. Faça uma linha para cada uma e leia a lista em voz alta."],
  ],
  "2": [
    [4, "convites", "Convites e leitura em voz alta", "Escrita e oralidade", "Prepare um convite com informações que o convidado precisa.",
      "Um convite explica o evento, a data, o horário e o lugar. Ao ler em voz alta, faça pequenas pausas para separar as informações.",
      "“Venha à troca de livros, sábado às 10h, na biblioteca.”", "Imagine o que alguém precisa saber para chegar ao evento.", [
        ["Leia: \"Venha brincar no pátio na sexta-feira!\"\nQual informação falta para combinar a hora?", "O horário", "O local", "O dia", "A atividade", "O convite já informa a atividade, o pátio e a sexta-feira."],
        ["Leia: \"Festa da turma! Dia 8, às 15h, na quadra.\"\nQual é o lugar?", "Na quadra", "No dia 8", "Às 15h", "Na biblioteca", "O trecho “na quadra” indica onde será a festa."],
        ["Qual frase é adequada para começar um convite?", "Venha à nossa feira de livros!", "A feira já acabou ontem.", "O livro fica na mesa.", "Essa palavra rima com livro.", "Venha chama alguém a participar."],
        ["O que torna a leitura em voz alta do convite mais clara?", "Fazer uma pequena pausa entre dia, hora e lugar.", "Juntar todas as informações sem pausa.", "Pular os números.", "Trocar o lugar enquanto lê.", "Separar as informações ajuda quem ouve a entendê-las."],
        ["Qual versão informa evento, dia, hora e local?", "Jogo da turma, sexta, às 16h, no pátio.", "Vamos jogar!", "Sexta, no pátio.", "No pátio às 16h.", "A primeira versão inclui todos os dados."],
      ], "Escreva um convite para uma brincadeira. Leia para alguém e pergunte se a pessoa conseguiu dizer o dia, a hora e o lugar."],
  ],
  "3": [
    [4, "poemas-e-rimas", "Poemas, versos e rimas", "Leitura e oralidade", "Reconheça versos, estrofes e efeitos de som.",
      "Cada linha de um poema pode ser um verso. Grupos de versos separados são estrofes. Rimas aproximam sons, muitas vezes no final dos versos.",
      "“Passa a bola no salão / bate forte o coração”. Salão e coração rimam.", "Leia alto e repare onde termina cada linha e quais sons voltam.", [
        ["Como se chama uma linha de um poema?", "Verso", "Título", "Capítulo", "Parágrafo de notícia", "Um verso é uma linha do poema."],
        ["Qual palavra rima com salão?", "Balão", "Sala", "Selo", "Sapo", "Salão e balão compartilham o som final ão."],
        ["Como se chama um grupo de versos separado por um espaço de outro grupo?", "Estrofe", "Letra", "Símbolo", "Personagem", "As estrofes são grupos de versos."],
        ["Qual par rima?", "Janela e panela", "Janela e jarra", "Panela e panfleto", "Pato e pedra", "Janela e panela têm sons finais semelhantes."],
        ["O que ajuda a perceber o ritmo de um poema?", "Ler em voz alta e perceber pausas e repetições.", "Contar só as letras do título.", "Ler tudo sem parar nem ouvir.", "Apagar o fim de cada verso.", "As pausas e repetições contribuem para o ritmo."],
      ], "Crie dois versos sobre a sua rua ou escola. Teste uma rima lendo os dois em voz alta."],
  ],
  "4": [
    [4, "relato-de-observacao", "Relatos de observação", "Escrita e oralidade", "Registre o que observou e apresente os resultados com clareza.",
      "Um relato informa o que foi observado, quando e como. Separe o registro do que você acha que explica o resultado.",
      "“Na terça, a muda media 6 cm. Na sexta, media 8 cm.” Esse trecho registra as medidas.", "Separe a observação que poderia ser conferida da sua interpretação.", [
        ["Qual frase registra diretamente uma observação?", "A muda media 8 cm na sexta.", "A planta parecia festejar.", "A flor é a melhor da escola.", "O vaso deve gostar de mim.", "A medida é um dado observado e registrado."],
        ["Qual detalhe ajuda outra turma a repetir a observação?", "Medir a planta no mesmo horário com uma régua.", "Anotar apenas o apelido da planta.", "Escolher outro objeto sem registrar.", "Falar só que foi divertido.", "Horário e método tornam possível repetir a observação."],
        ["Qual é o melhor início para apresentar uma pesquisa breve?", "Nós medimos o crescimento de duas mudas durante uma semana.", "Deu certo, pronto.", "Vou contar algo sem dizer o que observei.", "Nunca usamos nenhum registro.", "O início identifica o objetivo e a duração da pesquisa."],
        ["Qual palavra liga dois registros em sequência?", "Depois", "Porque", "Embora", "Ou", "Depois indica que um registro vem após o outro."],
        ["Qual dado ajudaria a comparar o crescimento de duas plantas?", "As alturas das duas nas mesmas datas.", "A cor de apenas um dos vasos.", "O nome da pessoa que fez a tarefa.", "O tamanho do cartaz da sala.", "Medidas das duas plantas nos mesmos dias permitem comparar a mudança."],
      ], "Observe o mesmo lugar em dois horários. Anote data, hora e uma mudança que você viu. Conte o resultado em três frases."],
  ],
  "5": [
    [4, "resumo-e-apresentacao", "Resumo e apresentação", "Escrita e oralidade", "Selecione ideias centrais e explique um tema com suas palavras.",
      "Um resumo preserva as ideias principais e reduz detalhes secundários. Uma apresentação inclui o objetivo, alguns pontos em ordem e uma conclusão.",
      "De um texto sobre o uso de bicicletas, você pode resumir os benefícios e uma dificuldade citada pelo autor.", "Pergunte qual ideia se perderia se você apagasse o trecho.", [
        ["Qual é o objetivo de um resumo?", "Apresentar as ideias principais de forma mais breve.", "Copiar cada frase.", "Mudar a conclusão para a sua preferência.", "Colocar detalhes novos que não estavam no texto.", "O resumo mantém o sentido das ideias centrais."],
        ["Leia: \"A biblioteca ampliou o horário, e mais estudantes passaram a pegar livros.\"\nQual resume melhor?", "O horário maior aumentou o uso da biblioteca.", "A biblioteca fechou.", "Os alunos esqueceram os livros.", "O horário maior impediu empréstimos.", "A resposta mantém a mudança e a consequência relatadas."],
        ["O que ajuda quem está ouvindo uma apresentação?", "Avisar qual é o assunto e apresentar os pontos em ordem.", "Trocar de tema sem avisar.", "Terminar antes de dizer o tema.", "Ler apenas números sem explicar.", "Uma ordem clara ajuda o público a acompanhar."],
        ["Qual expressão é adequada para iniciar uma conclusão?", "Em resumo", "Era uma vez", "Querido diário", "Boa noite, cheguei agora", "Em resumo sinaliza a retomada dos pontos principais."],
        ["Que frase preserva a cautela de “O projeto pode aumentar as visitas”?", "O projeto tem potencial para aumentar as visitas.", "O projeto certamente já dobrou as visitas.", "O projeto não mudará as visitas.", "O projeto encerrou as visitas.", "As duas frases apresentam a mudança como possibilidade."],
      ], "Leia uma aula de outra matéria e explique o assunto em três frases. Confira se sua versão mantém a ideia central."],
  ],
  "6": [
    [4, "roteiro-e-entrevista", "Roteiro de entrevista", "Oralidade", "Planeje perguntas claras, escute e retome respostas.",
      "Entrevistas têm objetivo e público. Perguntas abertas convidam a explicar. Antes de divulgar uma fala, mantenha o sentido e indique quem respondeu.",
      "“Como você começou a cuidar da horta?” costuma gerar um relato mais completo que “Você gosta da horta?”.", "Veja se a pergunta permite uma explicação e combina com o tema.", [
        ["Qual é uma pergunta aberta?", "Como a biblioteca escolhe os livros novos?", "A biblioteca abriu hoje?", "Você leu este livro?", "O livro foi devolvido?", "Como convida a explicar um processo."],
        ["Qual pergunta liga a entrevista à experiência da pessoa?", "O que mudou no bairro desde que você chegou?", "Você é obrigado a gostar de tudo?", "Por que todos pensam o mesmo?", "Você concorda com a resposta que eu já escrevi?", "A pergunta convida a pessoa a contar uma observação própria."],
        ["Qual ação ajuda a escutar melhor?", "Esperar a resposta e pedir esclarecimento se precisar.", "Completar todas as frases da pessoa.", "Trocar de assunto sem ouvir o final.", "Gravar a opinião como se fosse um fato confirmado.", "Escuta e esclarecimento mantêm o diálogo compreensível."],
        ["O que deve acompanhar uma fala citada numa entrevista?", "A indicação de quem falou.", "Somente a cor da página.", "Uma frase de outra entrevista.", "Uma opinião atribuída a um desconhecido.", "Identificar a autoria ajuda a entender a perspectiva da fala."],
        ["Qual pergunta funciona como continuidade para “Aprendi com minha avó”?", "O que ela ensinou a você primeiro?", "Qual é o café mais bonito do mundo?", "Você decide todas as perguntas?", "Posso apagar o que você disse?", "A pergunta retoma a resposta e pede um detalhe pertinente."],
      ], "Prepare duas perguntas abertas sobre uma lembrança do bairro. Convide alguém de casa a responder e anote uma ideia que aprendeu."],
  ],
  "7": [
    [4, "carta-de-reivindicacao", "Carta de solicitação", "Escrita", "Escreva pedidos com destinatário, motivo e proposta.",
      "Uma solicitação indica quem poderá agir, o que se pede e por que o pedido é importante. Um exemplo ou dado pode apoiar a proposta.",
      "“À direção da escola, pedimos ampliar o horário da sala de leitura. Muitas turmas terminam depois do fechamento.”", "Confira se o texto explica o problema e o pedido de forma específica.", [
        ["Qual destinatário faz sentido para pedir uma melhoria no pátio da escola?", "A direção da escola", "Uma loja de sapatos de outro bairro", "Quem narra uma história fictícia", "Uma emissora sem relação com a escola", "A direção pode ajudar a encaminhar mudanças na escola."],
        ["Qual frase traz um pedido claro?", "Solicitamos a manutenção dos bancos da praça.", "Os bancos existem em algum lugar.", "Era uma tarde na praça.", "Uma vez vimos um banco.", "Solicitamos identifica a ação desejada."],
        ["Que informação fortalece um pedido de conserto do bebedouro?", "Há uma semana, duas turmas usam o único bebedouro restante.", "O caderno está com capa nova.", "Toda água é sempre igual.", "A sala tem uma janela antiga.", "O dado descreve o problema e quem é afetado."],
        ["Qual tom funciona numa carta de solicitação?", "Respeitoso e direto", "Agressivo e confuso", "Irônico em todas as frases", "Sem indicar a ação desejada", "Palavras claras e respeitosas facilitam o diálogo."],
        ["Qual fecho oferece um caminho para continuar a conversa?", "Agradecemos a atenção e podemos apresentar os dados na reunião.", "Mudem tudo imediatamente sem conversar.", "Não há ninguém responsável pelo texto.", "Este pedido não tem relação com o assunto.", "A frase agradece e indica como o assunto pode ser discutido."],
      ], "Escreva um pedido de melhoria para um espaço que usa. Inclua destinatário, problema, um exemplo e proposta."],
  ],
  "8": [
    [4, "resenha", "Resenha e critérios de avaliação", "Escrita", "Apresente uma obra e sustente sua avaliação com exemplos.",
      "A resenha combina apresentação e avaliação. Você pode discutir estrutura, personagens ou clareza. Use exemplos da obra, sem revelar um desfecho se isso prejudicar quem ainda vai ler.",
      "“O mistério cresce em cada capítulo porque o autor fornece pistas aos poucos.”", "Separe o que a obra apresenta da sua avaliação.", [
        ["Qual trecho avalia a obra com um motivo?", "O suspense funciona porque as pistas aparecem aos poucos.", "A obra tem 120 páginas.", "O autor se chama Raul.", "O livro veio da biblioteca.", "O trecho sustenta a avaliação com um aspecto da obra."],
        ["Qual informação apresenta a obra ao leitor?", "Seu título e assunto", "O número de canetas da mesa", "A cor da parede onde foi lida", "O nome de uma obra não relacionada", "Identificar título e tema contextualiza a resenha."],
        ["Como evitar um spoiler importante na resenha?", "Comentar o conflito e omitir a solução final.", "Recontar a cena final em detalhes.", "Contar a revelação antes de explicar o tema.", "Descrever literalmente o último parágrafo.", "Descrever o conflito pode preservar a surpresa do desfecho."],
        ["Qual crítica utiliza um critério claro?", "A ordem dos capítulos dificulta acompanhar a sequência dos acontecimentos.", "É ruim. Acabou.", "Tem páginas.", "A capa tem um título.", "A análise aponta um problema de organização e seu efeito na leitura."],
        ["Qual é o papel de exemplos numa resenha?", "Apoiar a avaliação com elementos da obra.", "Substituir toda a identificação da obra.", "Provar que ninguém pode discordar.", "Preencher linhas sem acrescentar sentido.", "O exemplo permite que o leitor acompanhe o motivo da avaliação."],
      ], "Escreva uma resenha de quatro frases sobre uma história. Apresente a obra, escolha um critério, dê um exemplo e conclua."],
  ],
  "9": [
    [4, "debate-com-evidencias", "Debate com evidências", "Oralidade e argumentação", "Defenda uma posição, escute objeções e responda com precisão.",
      "Num debate, formule sua tese, dê evidências e responda ao argumento apresentado. Reformular com cuidado a ideia do outro ajuda a evitar respostas a algo que ninguém afirmou.",
      "“Você apontou o custo de compra. Minha proposta considera também a manutenção ao longo de cinco anos.”", "Veja se a resposta enfrenta o argumento e usa uma evidência pertinente.", [
        ["Qual resposta examina o argumento em vez de atacar a pessoa?", "O dado apresentado é antigo; precisamos conferir uma medição recente.", "Você nunca sabe de nada.", "Ninguém deveria escutar essa pessoa.", "O comentário vale menos pelo jeito de falar.", "A primeira resposta discute a evidência que foi trazida."],
        ["O que ajuda a fazer uma réplica justa?", "Resumir o que a pessoa disse e confirmar que entendeu.", "Responder a uma frase que ela não disse.", "Ignorar todas as razões contrárias.", "Trocar a proposta por um tema sem relação.", "Conferir a interpretação permite responder à ideia real do outro."],
        ["Qual argumento usa uma evidência ligada ao acesso à biblioteca?", "Os registros mostram maior procura no fim da tarde.", "O pátio tem uma parede verde.", "Eu dormi tarde ontem.", "Há muitas nuvens hoje.", "A procura por horário ajuda a discutir quando a biblioteca deve abrir."],
        ["Qual frase reconhece a diferença entre dado e projeção?", "Hoje há 35 empréstimos por dia; o aumento previsto ainda precisa ser observado.", "A projeção já aconteceu com certeza.", "Toda hipótese é uma medição.", "Se eu desejo 50 empréstimos, isso é um dado.", "A primeira frase separa a medição atual de uma estimativa futura."],
        ["O que você pode fazer se uma evidência contradiz sua tese?", "Rever a tese ou explicar com dados os limites da evidência.", "Apagar a informação da discussão.", "Mudar a frase da fonte para concordar com você.", "Desqualificar a pessoa que trouxe a fonte.", "O debate permite rever posições conforme a qualidade das evidências."],
      ], "Escolha uma melhoria para a escola. Apresente uma tese e um dado. Escreva uma objeção plausível e responda a ela."],
  ],
});

export const englishUnits: Partial<Record<Grade, Topic[]>> = {
  "6": createUnits("6", "ingles", [
    [4, "lugares-e-orientacao", "Lugares e direções", "Leitura e interação", "Use instruções curtas para localizar um lugar.",
      "Go straight orienta seguir em frente. Turn left e turn right indicam virar. Next to e across from ajudam a localizar um ponto.",
      "“The library is next to the park.” A biblioteca fica ao lado do parque.", "Procure as palavras que indicam o movimento ou a posição.", [
        ["Leia: \"Turn left at the park.\"\nQual direção a instrução indica?", "Virar à esquerda", "Virar à direita", "Continuar reto", "Voltar ao começo", "Left significa esquerda."],
        ["Leia: \"The school is across from the bank.\"\nOnde está a escola?", "Em frente ao banco", "Dentro do banco", "Na mesma sala do banco", "Atrás de uma montanha", "Across from indica do outro lado, em frente."],
        ["Qual comando pede para seguir em frente?", "Go straight", "Turn left", "Turn right", "Stop here", "Go straight orienta a continuar na direção atual."],
        ["Qual pergunta pede a localização da biblioteca?", "Where is the library?", "When is lunch?", "What is your name?", "How old are you?", "Where pergunta onde."],
        ["Leia: \"Walk to the bus stop. The museum is next to it.\"\nO que fica ao lado do ponto de ônibus?", "O museu", "A rua inteira", "A estação de trem", "A escola", "Next to it retoma bus stop: o museu fica ao lado do ponto."],
      ]],
  ]),
  "7": createUnits("7", "ingles", [
    [4, "biografias", "Biografias e cronologia", "Leitura e escrita", "Reconheça eventos importantes e marcadores de tempo.",
      "Uma biografia conta a vida de uma pessoa. Was born, moved, worked e started indicam eventos. Datas e expressões ajudam a ordená-los.",
      "“Ada was born in 1815.” A frase indica o momento do nascimento.", "Separe cada verbo de ação da data a que ele está ligado.", [
        ["Leia: \"Nora was born in 2002. She moved to Recife in 2012.\"\nEm que ano ela se mudou?", "2012", "2002", "2022", "2000", "Moved to indica a mudança de cidade."],
        ["Qual expressão indica nascimento?", "was born", "grew up", "studied", "visited", "Was born significa nasceu."],
        ["Leia: \"Jo worked at a museum before she started teaching.\"\nQual evento veio antes?", "Trabalhar no museu", "Começar a ensinar", "Nascer no museu", "Viajar de férias", "Before mostra que o trabalho no museu aconteceu primeiro."],
        ["Em um relato, o que significa two years later?", "Dois anos depois", "Dois anos antes", "Durante dois meses", "Toda terça-feira", "Later coloca o acontecimento depois do anterior."],
        ["Leia: \"He won a prize in 2018 and published a book in 2021.\"\nO que aconteceu em 2021?", "Ele publicou um livro.", "Ele ganhou o prêmio.", "Ele mudou de escola.", "Ele se aposentou.", "Published a book significa publicou um livro."],
      ]],
  ]),
  "8": createUnits("8", "ingles", [
    [4, "mensagens-e-convites", "Mensagens e convites", "Escrita e interação", "Interprete propostas, horários e respostas de aceitação.",
      "Para convidar, podemos usar Would you like to ou Let's. Respostas como I'd love to e Sorry, I can't indicam aceitação ou impossibilidade.",
      "“Would you like to join us at 4?” É um convite, com horário marcado para as quatro.", "Veja se a frase propõe, aceita ou recusa uma ação.", [
        ["Qual frase convida alguém a jogar?", "Would you like to play with us?", "I played yesterday.", "Have you got a pencil?", "How old is the game?", "Would you like to apresenta um convite."],
        ["Leia: \"Sorry, I can't. I have class at five.\"\nPor que a pessoa recusou?", "Porque tem aula às cinco.", "Porque o local está fechado.", "Porque já chegou à festa.", "Porque perdeu o endereço.", "I have class at five significa tenho aula às cinco."],
        ["Qual frase aceita um convite?", "I'd love to!", "Sorry, I can't.", "Maybe another time.", "I won't be there.", "I'd love to expressa que a pessoa gostaria de aceitar."],
        ["Leia: \"Let's meet at the library after lunch.\"\nQuando será o encontro?", "Depois do almoço", "Antes do almoço", "De manhã cedo", "Ontem à noite", "After lunch indica depois do almoço."],
        ["Qual frase sugere reagendar um encontro?", "Could we meet on Saturday instead?", "I had a sandwich yesterday.", "I am reading a book.", "The room is red.", "Instead propõe sábado como alternativa ao plano anterior."],
      ]],
  ]),
  "9": createUnits("9", "ingles", [
    [4, "argumentos-em-ingles", "Opiniões com justificativa", "Leitura e argumentação", "Reconheça posições, motivos e contrastes num debate curto.",
      "In my opinion costuma introduzir a opinião. Because explica um motivo. However avisa que a frase seguinte traz um contraste ou ressalva.",
      "“I like the plan because it saves water. However, it may cost more.”", "Localize a opinião, marque o motivo e confira se aparece uma ressalva.", [
        ["Leia: \"In my opinion, we should plant more trees near the school.\"\nQual é a opinião?", "Devemos plantar mais árvores perto da escola.", "Todas as árvores foram cortadas.", "A escola está fechada.", "A praça nunca teve árvores.", "We should plant more trees expressa a proposta defendida."],
        ["Leia: \"I walk to school because it is close to my home.\"\nQual o motivo?", "A escola fica perto de casa.", "A escola fica em outro estado.", "A pessoa perdeu uma bicicleta.", "A aula já terminou.", "Because apresenta a proximidade da escola como motivo."],
        ["Que palavra pode introduzir uma ressalva em inglês?", "However", "Yesterday", "Together", "Eleven", "However equivale, em muitos contextos, a porém ou no entanto."],
        ["Leia: \"The idea may work, but we need more evidence.\"\nO que ainda é necessário?", "Mais evidências", "Mais adjetivos", "Uma viagem de ônibus", "Menos informações", "Need more evidence significa precisar de mais evidências."],
        ["Qual frase discorda de modo respeitoso e dá um motivo?", "I disagree because the survey only included one class.", "You are always wrong!", "It is Tuesday.", "I disagree, and I won't read the survey.", "A resposta aponta uma limitação da amostra em vez de atacar a pessoa."],
      ]],
  ]),
};
