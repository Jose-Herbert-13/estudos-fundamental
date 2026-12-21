import { artAndMovementCases } from "@/data/textbook-art-cases";
import { additionalScienceCases } from "@/data/textbook-science-cases";
import { mathCases } from "@/data/textbook-math-cases";

// Linhas na mesma ordem dos capítulos dos módulos correspondentes.
const cases: Record<string, string> = {
  ...mathCases,
  ...additionalScienceCases,
  ...artAndMovementCases,
  "english-sala-rotina-e-cultura": `
Pedir repetição | Você não entendeu o fim de um aviso em inglês. | “Could you repeat that, please?” pede que a pessoa repita. Please dá um tom cortês. | Como pedir permissão para perguntar algo? | “May I ask a question?”
Buscar informação específica | Um aviso diz “School concert. Friday at 3 p.m.”. | O título identifica o evento. Para responder “When?”, procure dia e hora. | Como encontrar a hora sem traduzir o aviso inteiro? | Procure números e indicações como a.m. e p.m.
Rotina e ação em andamento | Compare “I read after lunch” com “I am reading now”. | A primeira indica hábito. Am + reading e now mostram que a ação está acontecendo. | Complete “Lia ___ reading now”. | “Lia is reading now”.
Comandos e posse | Leia “Close Ana’s book”. | Close é a instrução. Ana’s mostra de quem é o livro. | Como dizer “Abra seu caderno”? | “Open your notebook”.
Vocabulário em contexto | Em um jogo, “team” aparece ao lado de uma lista de jogadores. | A lista dá uma pista de que team significa equipe. Registre o exemplo junto da palavra. | Por que anotar uma frase junto de uma palavra nova? | Para recordar a situação e distinguir sentidos.
`,
  "english-relatos-e-investigacao": `
Organizar uma entrevista | “First I moved to Recife. Later I started school there.” | First anuncia a primeira ação. Later marca o que aconteceu depois. | Como perguntar o que aconteceu em seguida? | “What happened next?”
Fonte e acontecimento | Leia “Maya graduated in 2015”, num texto assinado por sua escola. | Separe o fato da data. Registre a escola como fonte para comparar com outra biografia. | Por que anotar o autor? | Para reencontrar e avaliar a origem da informação.
Passado contínuo e evento pontual | “I was studying when the lights went out.” | Was studying estava em andamento. Went out ocorreu naquele momento. | Complete “They ___ playing when it started to rain”. | “They were playing when it started to rain”.
Quem age e quem recebe | “We helped her” e “She could swim at six”. | We faz a ação e her recebe. Could indica habilidade no passado nesse contexto. | Complete “He helped ___”, referindo-se a “we”. | “He helped us”.
O contexto muda o sentido | “We sat by the river bank.” | River indica que bank significa margem. Em “I opened an account at the bank”, a conta é a pista de banco. | Em “A fish jumped near the bank”, que sentido combina mais? | Margem, pelo contexto da água.
`,
  "english-planos-comparacoes-e-textos": `
Confirmar o sentido | Alguém diz “Meet me at the front”, mas há duas entradas. | “Do you mean the main entrance?” mostra sua interpretação e pede confirmação. | Como perguntar o que a pessoa quis dizer? | “What do you mean?”
Fazer inferências com pistas | “Lina held her coat tight and looked for shelter.” | Coat e shelter sugerem que ela quer se proteger do clima. O texto não dá a temperatura. | “Téo smiled and showed the prize.” Como Téo pode estar se sentindo? | Alegre ou orgulhoso. O sorriso e o prêmio são pistas.
Planos e comparação | “We’re going to take the bus. It is cheaper than a taxi.” | Going to mostra o plano. Cheaper than compara o custo. | Como dizer que a rota A é mais longa que a rota B? | “Route A is longer than route B.”
Contáveis, incontáveis e relativos | Compare “many cups” e “much milk”. | Cups é contável e plural. Milk é incontável nesse uso. | Complete “The person ___ helped” e “How ___ water?”. | Who e much.
Formar palavras | Leia “This road is unsafe”. | Safe significa seguro. Un- inverte o sentido nesse caso. | Se kind significa gentil, o que indica unkind? | Indelicado ou pouco gentil, conforme o contexto.
`,
  "english-argumentos-cultura-digital": `
Distinguir conselho e motivo | “We should walk to school because it reduces traffic.” | Should apresenta conselho. Because ajuda a localizar a razão. | Qual é o conselho em “We should check the source because it may be outdated”? | Conferir a fonte.
Posição e evidência | “The park needs shade. Our survey found that few benches are shaded.” | A primeira frase toma posição. A segunda traz um resultado que pode sustentá-la. | Qual conector indica contraste: however ou therefore? | However.
Condição possível e hipotética | Compare “If it rains, we’ll wait” e “If I had a bike, I would ride”. | A primeira trata de um futuro possível. A segunda imagina uma condição. | Complete “If I had more time, I ___ read more”. | Would.
Modais e público | Um aviso diz “You must show your pass”. | Must deixa explícita a obrigação. Num aviso público, palavras completas ajudam quem não conhece as abreviações do grupo. | Qual costuma indicar conselho: must ou should? | Should.
Variedades em circulação | Uma placa usa “lift” e outra usa “elevator”. | Nos contextos das placas, ambas indicam elevador. A escolha pode variar conforme o lugar e o público. | Duas palavras para a mesma coisa tornam uma delas errada? | Não. Observe região, contexto e público.
`,
  "materiais-corpo-e-rotina": `
Objeto e material | Compare uma colher de madeira com outra de metal. | As duas são colheres pelo uso. Madeira e metal são os materiais. | Em “copo de plástico”, qual é o objeto e qual é o material? | Copo é o objeto. Plástico é o material.
Movimento e cuidado | Joana guardou os lápis e foi lanchar. | As mãos ajudaram a segurar os lápis. Antes do lanche, ela lava as mãos com água e sabão. | Que parte do corpo apoia a maioria dos passos quando caminhamos? | Os pés.
Pistas para incluir mais pessoas | Uma brincadeira começa quando alguém levanta uma placa. | Quem não vê a placa pode perder o sinal. Uma palma permite perceber o começo pelo som. | Como marcar a vez sem depender só da cor? | Use um símbolo junto da cor ou diga o nome de quem joga.
Observar o mesmo lugar em horários diferentes | Ana desenha a rua de manhã e à noite. | Ela fica no mesmo ponto. A diferença na iluminação pode ser comparada no desenho. | Que terceiro horário poderia registrar? | A tarde, mantendo o lugar da observação.
`,
  "materiais-plantas-e-sol": `
Propriedade e função do material | Uma janela precisa deixar ver o pátio. | Um material transparente atende ao objetivo. Um material opaco bloqueia a visão. | Que propriedade ajuda quando o estojo precisa dobrar? | Flexibilidade.
Identificar risco sem mexer | Uma criança encontra um frasco sem rótulo. | Ela não abre nem cheira. Avisa um adulto de confiança. | Por que é perigoso colocar produto de limpeza numa garrafa de suco? | Pode ser confundido com bebida. Deve ficar na embalagem identificada e longe de crianças.
Registrar seres vivos | Um caracol aparece num canteiro úmido após a chuva. | Anote o local, a umidade e o que o animal fazia. Um registro descreve aquela observação. | Que dois dados anotar ao ver uma ave perto da escola? | Por exemplo, local e horário.
Comparação justa entre plantas | Compare duas mudas parecidas expostas a quantidades diferentes de luz. | Mantenha vasos e rega semelhantes. Registre o crescimento de ambas. | Por que não mudar também a quantidade de água? | Ficaria mais difícil separar o efeito da luz do efeito da água.
Sombra ao longo do dia | Observe a sombra da mesma vara de manhã e de tarde. | Deixe a vara no lugar e marque onde a ponta da sombra chega em cada horário. | O que pode mudar entre as duas marcas? | A direção e o comprimento da sombra.
`,
  "som-luz-animais-e-terra": `
Vibração e som | Uma régua apoiada numa mesa soa quando sua ponta vibra. | Observe o movimento da ponta. Quando a vibração para, o som cessa. | Como começa o som de uma corda esticada quando é tocada? | Pela vibração da corda.
Grau de passagem da luz | Compare vidro limpo, papel vegetal e papelão. | O vidro permite ver detalhes. O papel vegetal difunde a luz. O papelão impede a passagem de boa parte dela. | Por qual dos três é mais fácil ver detalhes? | Pelo vidro limpo.
Fases da vida | Compare um girino e um sapo adulto. | Coloque as fases em ordem. A forma e a maneira de viver mudam durante o desenvolvimento. | Lagarta e borboleta adulta podem ser fases do mesmo indivíduo? | Sim. Ocorre metamorfose.
Representar a Terra | Compare um globo com um mapa-múndi. | O globo representa a forma em volume. O mapa representa a superfície numa folha. | A Lua pode ser vista durante o dia? | Pode, dependendo da fase e de onde ela está no céu.
Cobertura do solo | Compare o escoamento da chuva em duas encostas parecidas, uma com vegetação e a outra com solo exposto. | A cobertura reduz o impacto das gotas e pode diminuir a erosão. Observe a quantidade de sedimentos. | Por que escolher encostas com inclinação parecida? | Para investigar o efeito da cobertura sem misturá-lo com o da inclinação.
`,
  "materia-evolucao-e-universo": `
Definir o sistema antes de pesar | Uma transformação libera gás num frasco fechado. | O gás continua dentro e faz parte do total medido. Compare a massa de todo o conjunto. | Por que a massa medida pode diminuir num frasco aberto? | Parte do material pode sair como gás.
Faixas do espectro | Compare luz visível e infravermelho. | Ambas são radiações eletromagnéticas. Ocupam faixas diferentes de frequência. | Raios X são visíveis para os olhos? | Não. Pertencem a outra faixa do espectro.
Variação herdável e seleção | Uma característica herdável ajuda parte de uma população a deixar mais descendentes. | Descendentes podem herdar a característica. Com gerações, ela pode ficar mais frequente. | Um indivíduo precisa mudar por vontade para haver seleção? | Não. A seleção envolve diferenças entre indivíduos e sua reprodução.
Medir efeitos de conservação | Uma estrada separa dois trechos de mata. | Um corredor pode permitir deslocamentos. Compare registros antes e depois para verificar quais espécies o usam. | Criar um corredor basta para afirmar que funcionou? | Não. É necessário acompanhar o uso e as populações.
Escalas e tipos de pergunta | Uma turma compara uma narrativa sobre a Lua e um modelo da órbita lunar. | A narrativa ajuda a estudar memória e cultura. O modelo ajuda a explicar fenômenos físicos. | O Sistema Solar ocupa toda a Via Láctea? | Não. Ocupa uma pequena parte da galáxia.
Ano-luz como distância | Uma estrela fica a cinco anos-luz. | Sua luz percorre essa distância em cinco anos. A unidade mede distância. | Uma estrela a dez anos-luz é vista aproximadamente como era quando? | Como era há dez anos, no referencial usado para expressar essa distância.
`,
};

export function getTextbookCase(module: string, chapter: number) {
  return cases[module]?.trim().split("\n")[chapter]?.trim().split(" | ");
}
