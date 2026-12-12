import { buildModules, type ModulePlan } from "@/data/study-modules";
import type { Grade } from "@/data/grades";

const earlyArts: ModulePlan[] = [
  ["imagem-materiais-e-patrimonio", "Imagens, materiais e patrimônio", "Artes visuais e integradas", "Aprecie obras, experimente técnicas e reconheça matrizes culturais.", [
    ["Contextos e matrizes culturais", "Compare ilustração, grafismo, escultura e fotografia de artistas e grupos diversos. Descubra de onde vêm e como circulam. Use fontes identificadas e respeite símbolos de uso restrito."],
    ["Elementos visuais", "Ponto, linha, forma, cor, textura e espaço ajudam a compor uma imagem. Compare duas versões do mesmo desenho, mudando só a posição ou a cor de um elemento."],
    ["Materialidade e criação", "Papel, tecido e argila respondem de modos diferentes. Faça um esboço, experimente e registre o que mudou na versão final. A decisão sobre materiais também tem consequências ambientais."],
    ["Exposição, memória e tecnologia", "Curar ou expor é escolher, organizar e contextualizar. Fotos ou gravações podem registrar o processo. Pergunte antes de divulgar imagens de outras pessoas."],
  ], ["Crie uma colagem sobre um lugar conhecido usando dois materiais. Invente uma legenda que explique uma escolha de cor ou posição.", "Uma tira de papel azul pode representar o rio e ficar embaixo das casas. A posição ajuda a mostrar como o rio se relaciona ao lugar."]],
  ["musica-danca-e-teatro", "Música, dança e teatro", "Artes cênicas e música", "Crie e observe ritmos, gestos, improvisos e cenas.", [
    ["Música e notações", "Explore sons do corpo, objetos e instrumentos. Compare duração, intensidade, altura e timbre. Escolha símbolos para registrar toques e pausas numa sequência."],
    ["Dança e espaço", "Combine direções, níveis, tempo e pausas. Compare danças de contextos culturais distintos sem considerar uma versão a única possível."],
    ["Teatro e imaginação", "Use movimento, voz, espaço e objeto imaginário para mostrar uma situação. Um gesto pode indicar o que a personagem sente ou tenta fazer."],
    ["Criação coletiva e artes integradas", "Numa cena, imagem, som e corpo podem se complementar. Escute o grupo, teste duas versões e diga quais mudanças facilitaram a compreensão."],
  ], ["Crie uma cena sem fala sobre procurar um livro. Use um som para marcar a descoberta e uma pausa para preparar o final.", "A personagem verifica duas prateleiras imaginárias, faz uma pausa e encontra o livro. Um toque curto pode destacar a descoberta."]],
];

const laterArts: ModulePlan[] = [
  ["imagem-processo-e-circuito-cultural", "Imagem, criação e circuitos da arte", "Artes visuais e integradas", "Analise linguagens, contextos, patrimônio e circulação de obras.", [
    ["Leitura visual e materialidade", "Compare fotografia, desenho, pintura, performance e instalações. Enquadramento, contraste, suporte e escala orientam a experiência do público."],
    ["Contextos, patrimônio e matrizes", "Obras se relacionam com movimentos, territórios e memórias diferentes. Investigue perspectivas indígenas, africanas, afro-brasileiras e outras observando contexto, autoria, continuidade e apropriações."],
    ["Processos autorais e coletivos", "Crie versões de uma proposta e anote as escolhas. Avalie o efeito de cada material, estrutura de composição e referência poética."],
    ["Sistemas da linguagem e tecnologia", "Galerias, espaços comunitários, redes e museus influenciam o que circula. Registre autoria, créditos, formas de acesso e regras de compartilhamento."],
  ], ["Compare duas imagens de um mesmo assunto em técnicas diferentes. Proponha uma ordem expositiva e escreva as legendas.", "Uma foto pode destacar o enquadramento; uma colagem, relações entre recortes. As legendas identificam autoria, técnica e um aspecto que orienta a comparação."]],
  ["composicao-sonora-cena-e-movimento", "Composição sonora, cena e movimento", "Música, dança e teatro", "Interprete e crie produções cênicas e sonoras em contexto.", [
    ["Música, usos e repertórios", "Investigue a função da música em celebrações, filmes, apresentações e ambientes urbanos. Compare pulsação, timbre, formas de registro e possibilidades de improvisação."],
    ["Danças, técnicas e contextos", "Observe peso, espaço, fluência e tempo. Compare formas de circulação, identidades e origens de danças sem transformar um estilo em estereótipo."],
    ["Teatro e dramaturgia", "A construção de cena pode usar dramaturgia, gesto, iluminação, figurino, cenário e sonoplastia. Experimente alteração de um elemento para verificar como muda a interpretação."],
    ["Criação, análise e integração", "Planeje uma produção, teste com o grupo e documente o processo. Integre elementos de mais de uma linguagem com uma intenção definida, em vez de simplesmente colocá-los lado a lado."],
  ], ["Planeje uma cena curta usando espaço, ritmo e um objeto. Faça duas versões com sons diferentes e explique o efeito.", "A mesma caminhada pode soar tensa com batidas espaçadas ou leve com um ritmo regular. Compare o que o público percebeu com sua intenção."]],
];

export const artsCurriculum = {
  early: buildModules(earlyArts),
  late: buildModules(laterArts),
};

const firstPhysicalEducation: ModulePlan[] = [
  ["brincadeiras-esportes-e-dancas", "Brincadeiras, esportes, ginástica e danças", "Práticas corporais de 1º e 2º ano", "Reconheça maneiras de brincar, mover-se e combinar regras.", [
    ["Brincadeiras populares", "Compare versões de jogos da comunidade. Identifique objetivo, espaço e regra principal. A turma pode adaptar turnos e materiais para que todos participem."],
    ["Marca e precisão", "Compare tempo e distância em esportes de marca. Em esportes de precisão, avalie acertos ou a distância até um alvo. Monte desafios simples com papel e espaço livre."],
    ["Ginástica geral", "Explore apoios, pequenos deslocamentos, equilíbrios e formas do corpo que sejam confortáveis. Combine início, meio e fim de uma sequência em ritmo seguro."],
    ["Danças do cotidiano", "Observe o ritmo e gestos de danças conhecidas. Recrie um trecho curto, com direções e pausas, sem exigir movimentos idênticos de todos."],
  ], ["Crie uma brincadeira segurando uma bolinha de papel. Diga o objetivo, três regras e uma forma diferente de participar.", "Pode-se acertar um alvo no chão, jogar em turnos e manter a área livre. Uma pessoa pode lançar sentada ou escolher uma distância menor."]],
];

const middlePhysicalEducation: ModulePlan[] = [
  ["praticas-corporalidade-e-inclusao", "Jogos, esportes, ginástica, danças e lutas", "Práticas corporais de 3º ao 5º ano", "Conheça práticas populares e compare objetivos, contextos e formas de participação.", [
    ["Jogos de diferentes matrizes", "Pesquise brincadeiras de grupos indígenas, africanos e de outras comunidades. Conheça origem, regras e diferentes modos de recriar respeitando os grupos de referência."],
    ["Campo e taco, rede e invasão", "Jogos de campo e taco articulam rebatida, corrida e defesa. Rede/parede favorecem enviar e devolver. Invasão envolve proteger um espaço e avançar em direção à meta adversária."],
    ["Ginástica e danças", "Organize pequenos movimentos de equilíbrio e coordenação em sequência. Em danças populares, identifique contextos de celebração, ritmo, deslocamentos e diferenças entre versões."],
    ["Lutas como cultura corporal", "Lutas de tradições diversas podem ter regras, ritos, música e valores. Estude história, controle, respeito e limites de contato com orientação de um professor."],
  ], ["Adapte um jogo de rede para uma turma com experiências diferentes. Indique material, regra de pontuação e ajuste de acesso.", "Use material leve, uma linha no chão para separar campos e turnos claros. Ajuste a distância ou deixe a trajetória quicar para ampliar a participação."]],
];

const juniorPhysicalEducation: ModulePlan[] = [
  ["jogos-esportes-ginastica-e-aventura", "Jogos, esportes e práticas urbanas", "Práticas corporais de 6º e 7º anos", "Estude estratégias, culturas juvenis e atividades seguras.", [
    ["Jogos eletrônicos e cultura juvenil", "Compare regras, objetivos e cooperação em jogos eletrônicos de épocas diferentes. Discuta como controles, acessibilidade e comunicação mudam a experiência."],
    ["Esportes de marca, precisão, invasão e técnico-combinatórios", "Identifique o critério de pontuação: tempo, alvo, meta ou uma combinação técnica observada. Crie maneiras de registrar resultados e comparar estratégias."],
    ["Condicionamento e danças urbanas", "Observe resistência, força, flexibilidade e coordenação em atividades distintas. Danças urbanas têm histórias e contextos diversos; agradeça as fontes e respeite como praticantes descrevem sua origem."],
    ["Lutas do Brasil e aventura urbana", "Compare origens, regras e valores de lutas brasileiras. Em práticas de aventura urbana, avalie percurso, equipamentos, orientação de responsáveis e segurança compartilhada."],
  ], ["Escolha duas práticas corporais e compare o objetivo e a regra de segurança que mais muda a participação.", "Num jogo de alvo, espaço livre e material leve reduzem riscos. Em orientação urbana, um percurso permitido, referências claras e acompanhamento são centrais."]],
];

const seniorPhysicalEducation: ModulePlan[] = [
  ["esportes-corpo-dancas-e-aventura", "Esportes, consciência corporal e aventura", "Práticas corporais de 8º e 9º anos", "Analise estratégias, práticas culturais, autonomia e inclusão.", [
    ["Rede, parede, campo e taco, invasão e combate", "Compare a lógica de pontuação e as funções de ataque e defesa em modalidades esportivas. Em esportes de combate, investigue apenas contexto, limites, categorias, pontuação e atuação da arbitragem."],
    ["Condicionamento e consciência corporal", "Observe como respiração, percepção corporal, intensidade e pausa influenciam as atividades. Discuta padrões corporais e confiabilidade de alegações sobre desempenho."],
    ["Danças de salão e lutas do mundo", "Estude origem, espaços de prática, ritmo e respeito à diversidade de formas de participação. Nas lutas, dê destaque à trajetória cultural e às regras de convivência."],
    ["Aventura na natureza", "Planeje percursos em locais autorizados, com orientação, sinalização e cuidado ambiental. Compare o que muda quanto a clima, acessibilidade, comunicação e condições de retorno."],
  ], ["Avalie um roteiro de percurso curto por critérios de acesso, risco e impacto ambiental. Faça duas alterações justificadas.", "Escolher um caminho sinalizado e não abandonar o grupo melhora a orientação. Evitar atalhos protege o ambiente, e uma rota alternativa acessível favorece a participação."]],
];

export const physicalEducationCurriculum = {
  first: buildModules(firstPhysicalEducation),
  middle: buildModules(middlePhysicalEducation),
  junior: buildModules(juniorPhysicalEducation),
  senior: buildModules(seniorPhysicalEducation),
};

export const englishCurriculum: Partial<Record<Grade, ReturnType<typeof buildModules>>> = {
  "6": buildModules([
    ["english-sala-rotina-e-cultura", "Inglês na sala de aula e na rotina", "Oralidade, leitura, escrita e cultura", "Apresente-se, localize informações e escreva sobre a rotina.", [
      ["Interação e escuta", "Use “May I ask a question?” para pedir a palavra e “Could you repeat that?” para pedir repetição. Ao escutar, reconheça nomes, cognatos e o tom da conversa."],
      ["Leitura e planejamento da escrita", "Leia título e imagens para levantar hipóteses. Use skimming para identificar o assunto e scanning para localizar detalhes. Antes de escrever, anote ideias e ordene-as."],
      ["Presente simples e contínuo", "“I play football after school” indica rotina. “I am playing now” indica ação em andamento. Em perguntas de rotina, use do ou does: “Does Lia play?”."],
      ["Imperativo, possessivos e genitivo", "“Open your book” é uma instrução. Your muda conforme o possuidor. “Lia’s book” indica o livro de Lia."],
      ["Vocabulário, pronúncia e interculturalidade", "Use listas temáticas de família, escola e rotina. O inglês tem diferentes variedades e circula em muitos países. Compare seu uso em placas, jogos e músicas sem presumir uma pronúncia única."],
    ], ["Escreva duas frases sobre sua rotina e uma sobre o que acontece agora. Convide alguém a ler e perguntar um detalhe.", "“I study in the morning. I play after school. I am reading now.” Uma pergunta possível é “When do you study?”."]],
  ]),
  "7": buildModules([
    ["english-relatos-e-investigacao", "Relatos, biografias e investigação", "Oralidade, leitura, escrita e cultura", "Leia e produza um relato no passado com marcadores de tempo.", [
      ["Convivência e investigação", "Prepare perguntas como “Where were you born?” e “What did you do next?”. Use palavras conhecidas e marcadores como first e later para acompanhar entrevistas."],
      ["Leitura e produção escrita", "Defina se procura uma data, uma ação ou a ideia central. Cruze páginas digitais com fontes identificadas. Na escrita, distribua a biografia por marcos ou parágrafos."],
      ["Passado simples e contínuo", "“She visited the museum” indica uma ação concluída. “She was visiting the museum when he called” mostra uma ação em andamento quando outra ocorreu. Did forma perguntas sobre o passado simples."],
      ["Pronomes e habilidade", "Deixe claro quem faz e quem recebe a ação: “She helped him”. Use can para uma habilidade atual e could para uma habilidade passada: “I could swim at six”."],
      ["Polissemia e língua global", "Bank pode indicar banco financeiro ou margem. O contexto resolve a escolha. O inglês conecta falantes de origens diversas, cujos sotaques, vocabulários e usos variam."],
    ], ["Escreva quatro frases sobre uma pessoa fictícia. Use duas datas, um verbo irregular e uma ação interrompida.", "“Mia was born in 2010. She moved in 2018. She went to a new school. She was studying when her friend called.”"]],
  ]),
  "8": buildModules([
    ["english-planos-comparacoes-e-textos", "Planos, comparações e textos em inglês", "Oralidade, leitura, escrita e cultura", "Negocie sentidos, faça inferências e revise textos.", [
      ["Esclarecer e negociar", "Use “What do you mean?” ou “Do you mean…?” para esclarecer. Tom de voz, pausas e gestos podem completar ou mudar o efeito de uma frase."],
      ["Leitura inferencial e textos literários", "Em relatos e notícias, compare sinais verbais e imagens. Numa história, junte pistas para inferir causas e sentimentos sem atribuir ao texto algo não indicado."],
      ["Futuro e comparações", "Going to pode indicar plano, e will pode apresentar decisão ou previsão. Em “This route is shorter than that one”, shorter than compara; “the shortest” destaca a menor rota."],
      ["Quantificadores e relativos", "Use many com plurais contáveis, como books, e much com incontáveis, como water. Who pode retomar pessoas: “the person who helped us”."],
      ["Formação de palavras, revisão e cultura", "Un- em unknown altera o sentido da base; -er em reader forma um nome. Leia sua mensagem com alguém, reveja clareza e considere costumes e contextos distintos."],
    ], ["Proponha um passeio em inglês com going to. Compare dois lugares e formule uma pergunta de esclarecimento.", "“We’re going to the museum. It is quieter than the park. Do you mean the museum near the station?”"]],
  ]),
  "9": buildModules([
    ["english-argumentos-cultura-digital", "Debate, argumentação e cultura digital em inglês", "Oralidade, leitura, escrita e cultura", "Avalie persuasão, reescreva argumentos e interprete linguagem digital.", [
      ["Persuasão e compreensão oral", "Identifique quem fala, o que pede e como usa razões, imagens, repetições ou emoção. Em “We should save water because…”, should introduz um conselho e because, o motivo."],
      ["Fontes e escrita argumentativa", "Confira autoria e data de mensagens. Estruture um texto com position, reason, evidence e conclusion. Use however para contraste e therefore para consequência."],
      ["Condicionais 1 e 2", "“If it rains, we’ll stay home” apresenta uma consequência possível. “If I had more time, I would read more” imagina uma situação hipotética."],
      ["Modais e registros digitais", "Must e have to indicam obrigação em muitos contextos; should, conselho; may e might, possibilidade. Abreviações de mensagens podem ser adequadas entre amigos e pouco claras num texto público."],
      ["História, circulação e identidades", "O inglês expandiu-se por processos históricos, coloniais e econômicos. Hoje circula na ciência, mídia e política. Seu uso também permite construir e negociar identidades entre comunidades diversas."],
    ], ["Escreva em inglês uma recomendação para verificar notícias. Use uma condicional, um modal e um conectivo.", "“If a post has no date, you should check the original source before sharing it. However, a date alone does not prove the story is accurate.”"]],
  ]),
};
