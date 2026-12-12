import type { Grade } from "@/data/grades";
import { createUnits } from "@/data/lesson-unit";
import type { Topic } from "@/types/question";

export const mathFoundation: Partial<Record<Grade, Topic[]>> = {
  "1": createUnits("1", "matematica", [
    [7, "calendario-e-comparacoes", "Calendário e comparações", "Grandezas e medidas", "Organize dias e compare comprimentos usando uma referência comum.",
      "No calendário, cada coluna pode indicar um dia da semana. Na comparação de comprimentos, alinhe uma ponta dos objetos ou repita uma mesma unidade.",
      "Alinhe duas fitas pela esquerda. A que chega mais longe é a mais comprida.", "Descubra se está comparando tempo ou tamanho.", [
        ["Quantos dias há em uma semana?", "7", "5", "6", "10", "Uma semana completa tem sete dias."],
        ["Logo depois de terça-feira vem qual dia?", "Quarta-feira", "Segunda-feira", "Quinta-feira", "Domingo", "A quarta-feira segue a terça-feira na semana."],
        ["Como comparar dois lápis com os olhos?", "Alinhar uma ponta deles e ver qual chega mais longe.", "Deixar cada um num lugar e olhar só a cor.", "Contar as letras dos nomes.", "Medir um com passos e outro com clipes diferentes.", "Uma mesma posição inicial permite comparar os extremos."],
        ["Uma fita tem 8 clipes de comprimento e outra tem 5, com clipes iguais. Qual é a menor?", "A de 5 clipes", "A de 8 clipes", "As duas são iguais", "Depende apenas da cor da fita", "Cinco unidades iguais ocupam menos espaço que oito."],
        ["O que ajuda a saber em que dia da semana cai o aniversário deste mês?", "O calendário do mês", "A cor do caderno", "Uma régua sem números", "O peso do bolo", "O calendário coloca cada data ao lado do dia da semana."],
      ]],
  ]),
  "2": createUnits("2", "matematica", [
    [7, "reais-e-centavos", "Reais, centavos e troco", "Grandezas e medidas", "Compare valores e descubra quanto sobra ao pagar.",
      "Cem centavos formam um real. Para achar o troco, retire o preço daquilo que foi pago.", "Pagando R$ 10 por algo que custa R$ 7, você deve receber R$ 3 de troco.", "Calcule quanto deve sobrar depois de separar o preço.", [
        ["Quantos centavos equivalem a 1 real?", "100", "10", "1", "50", "Um real é formado por cem centavos."],
        ["Quanto valem juntas duas moedas de 50 centavos?", "1 real", "50 centavos", "2 reais", "10 centavos", "50 + 50 = 100 centavos, ou um real."],
        ["Um livro custa 8 reais. Você paga com 10 reais. Qual é o troco?", "2 reais", "8 reais", "10 reais", "18 reais", "Retire o preço pago: 10 − 8 = 2."],
        ["Qual tem maior valor?", "5 reais", "5 centavos", "50 centavos", "1 real", "Cinco reais são 500 centavos, acima das demais opções."],
        ["Você tem duas moedas de 1 real e uma de 50 centavos. Qual é o total?", "R$ 2,50", "R$ 1,50", "R$ 1,00", "R$ 3,50", "As moedas de um real somam R$ 2,00. Os 50 centavos formam R$ 2,50."],
      ]],
  ]),
  "3": createUnits("3", "matematica", [
    [7, "regularidades-e-igualdades", "Regularidades e igualdades", "Álgebra", "Reconheça relações entre valores e sequências regulares.",
      "Uma sequência pode crescer ou diminuir com uma diferença constante. Duas expressões ficam ligadas pelo sinal de igual quando têm o mesmo resultado.", "10 + 2 e 7 + 5 podem ser ligados por igual. Os dois valem 12.", "Confira de quanto em quanto a sequência muda ou calcule os dois lados.", [
        ["O que vem depois de 9, 12, 15?", "18", "16", "17", "30", "Some três a cada passo."],
        ["Qual expressão também vale 14?", "9 + 5", "9 + 4", "10 + 3", "12 + 4", "Nove mais cinco dá 14."],
        ["Qual número falta em 26, 21, __, 11?", "16", "15", "17", "20", "A regra é tirar 5 a cada passo."],
        ["Que número completa 8 + 6 = 10 + □?", "4", "2", "6", "14", "A soma à esquerda é 14. À direita falta 14 − 10 = 4."],
        ["Qual regra produz 7, 11, 15, 19?", "Somar 4 a cada passo", "Somar 3 a cada passo", "Tirar 4 a cada passo", "Dobrar sempre", "Cada número é quatro unidades maior que o anterior."],
      ]],
  ]),
  "4": createUnits("4", "matematica", [
    [7, "area-em-unidades", "Área na malha quadriculada", "Grandezas e medidas", "Use quadrados unitários para comparar superfícies.",
      "Área mede a superfície. Conte quadrados inteiros e junte metades. Figuras com formas diferentes podem ter a mesma área.", "Quatro quadrados inteiros e duas metades equivalem à área de cinco quadrados.", "Diferencie o espaço de dentro da figura de sua borda.", [
        ["Uma figura cobre 3 fileiras com 4 quadradinhos completos. Qual é sua área?", "12 unidades quadradas", "7 unidades quadradas", "14 unidades quadradas", "4 unidades quadradas", "Conte três grupos de quatro: 3 × 4 = 12."],
        ["Qual é a área de 5 quadrados inteiros e 2 meios quadrados?", "6 unidades quadradas", "5 unidades quadradas", "7 unidades quadradas", "10 unidades quadradas", "Duas metades juntas valem um quadrado inteiro."],
        ["Uma forma em L usa 9 quadrados iguais. Um quadrado maior usa 9 desses quadrados. O que é igual nas duas?", "A área", "O formato", "A posição na malha necessariamente", "O comprimento de cada lado necessariamente", "O número de unidades quadradas é o mesmo."],
        ["O que mede somente o comprimento do contorno de uma figura?", "Perímetro", "Área", "Massa", "Tempo", "Perímetro é o comprimento da borda; área mede a superfície."],
        ["Se um retângulo cobre 10 quadradinhos e retiramos dois sem sobrepor, qual área sobra?", "8 unidades quadradas", "10 unidades quadradas", "12 unidades quadradas", "20 unidades quadradas", "10 − 2 = 8 quadrados restantes."],
      ], "Num papel quadriculado, desenhe duas figuras diferentes com área de oito quadradinhos. Compare seus contornos."],
  ]),
  "5": createUnits("5", "matematica", [
    [7, "proporcao-e-equivalencia", "Proporção e equivalência", "Álgebra", "Reconheça multiplicadores e encontre valores desconhecidos.",
      "Numa tabela proporcional, quando uma quantidade dobra, a relacionada também dobra. Na igualdade, o mesmo valor pode aparecer em formas diferentes.",
      "Se 2 cadernos baratos do mesmo preço custam R$ 12, quatro custam R$ 24, mantendo o preço por caderno.", "Encontre o valor unitário ou o fator que mudou uma quantidade.", [
        ["Três cadernos custam R$ 18, todos com o mesmo preço. Quanto custam seis?", "R$ 36", "R$ 24", "R$ 32", "R$ 108", "Dobrar a quantidade dobra o total: 18 × 2."],
        ["Duas porções usam 4 xícaras de água. Quantas xícaras usam 3 porções iguais?", "6", "5", "8", "12", "Cada porção usa 2 xícaras. Três usam 6."],
        ["Qual número completa 4 × □ = 15 + 9?", "6", "4", "5", "24", "15 + 9 = 24 e 24 ÷ 4 = 6."],
        ["Se 5 metros de fita custam R$ 20 e o preço é fixo por metro, quanto custa 1 metro?", "R$ 4", "R$ 5", "R$ 15", "R$ 25", "Divida o total pelos cinco metros: 20 ÷ 5 = 4."],
        ["Qual relação não deve ser tratada como proporcional?", "Altura de uma criança e idade ao longo da vida", "Preço total e quantidade com preço unitário fixo", "Total de rodas e número de bicicletas de duas rodas", "Quantidade de copos iguais e volume total que comportam", "Dobrar a idade não implica dobrar a altura."],
      ]],
  ]),
};
