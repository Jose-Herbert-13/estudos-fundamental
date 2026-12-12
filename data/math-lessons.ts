import type { Grade } from "@/data/grades";
import { makeTopic, type Exercise } from "@/data/lesson-builder";
import type { Difficulty, Topic } from "@/types/question";

type Factory = (variation: number, level: number) => Exercise;
const difficulties: Difficulty[] = ["facil", "medio", "dificil"];
const variations = 8;
const format = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 6 });
const n = (number: number) => format.format(number);

function numeric(prompt: string, answer: number, explanation: string, ...distractors: number[]): Exercise {
  const candidates = [...distractors, answer + 1, answer + 2, answer + 3];
  const alternatives = [...new Set(candidates.map(n).filter((option) => option !== n(answer)))];
  return [prompt, n(answer), alternatives[0], alternatives[1], alternatives[2], explanation];
}

type Lesson = [slug: string, title: string, description: string, lesson: string, example: string, hint: string, factory: Factory];

function build(grade: Grade, lessons: Lesson[]) {
  return lessons.map(([slug, title, description, lesson, example, hint, factory], index) => {
    const exercises = difficulties.flatMap((_, level) =>
      Array.from({ length: variations }, (_, variant) => factory(variant, level)),
    );
    return makeTopic(grade, "matematica", index + 1, slug, title, description, lesson, example, hint,
      exercises, difficulties.flatMap((level) => Array<Difficulty>(variations).fill(level)));
  });
}

export const mathLessons: Record<Grade, Topic[]> = {
  "1": build("1", [
    ["contagem", "Contagem e sequência", "Conte objetos e encontre números que faltam.", "Ao contar objetos, diga um número para cada objeto. Na sequência de um em um, o próximo número é sempre uma unidade maior.", "Em 4, 5, 6, vem 7 depois do 6. Você pode conferir usando os dedos.", "Aponte para cada bolinha ou continue a sequência em voz alta.", (i, level) => {
      const value = (level === 0 ? 2 : level === 1 ? 6 : 12) + i;
      if (level === 0) {
        const dots = Array(value).fill("●").join(" ");
        return numeric(`${dots}\nQuantas bolinhas você vê?`, value, `Conte uma vez cada bolinha. A última recebe o número ${value}.`, value - 1, value + 1, value + 2);
      }
      if (level === 1) return numeric(`Que número vem logo depois de ${value}?`, value + 1, `Ande uma casa para a frente: ${value} + 1 = ${value + 1}.`, value, value - 1, value + 2);
      return numeric(`Qual número falta nesta sequência: ${value - 1}, ___, ${value + 1}?`, value, `Conte de um em um: ${value - 1}, ${value}, ${value + 1}.`, value - 1, value + 1, value + 2);
    }],
    ["juntar-e-retirar", "Juntar e retirar", "Resolva problemas pequenos com objetos e desenhos.", "Quando juntamos dois grupos, somamos. Quando retiramos objetos, subtraímos. Você pode desenhar bolinhas e riscar as que saíram.", "Havia 5 lápis. Tirei 2. Posso riscar dois lápis e contar os 3 que sobraram.", "Comece pela quantidade inicial. Acrescente ou risque as unidades que mudaram.", (i, level) => {
      const first = (level === 0 ? 2 : 7) + i;
      const second = 1 + (i % 3);
      if (level === 0) return numeric(`Lia tinha ${first} lápis e ganhou mais ${second}. Quantos lápis ela tem agora?`, first + second, `Conte ${first} e avance mais ${second}: ${first} + ${second} = ${first + second}.`, first, first + second - 1, first + second + 1);
      if (level === 1) return numeric(`Havia ${first} tampinhas. Bia guardou ${second} na caixa. Quantas ficaram fora?`, first - second, `Separe ${second} das ${first} tampinhas. Ficam ${first} − ${second} = ${first - second} fora.`, first, first + second, first - second + 1);
      return numeric(`Havia ${first} folhas na mesa. Leo colocou mais 3 e depois tirou ${second}. Quantas ficaram na mesa?`, first + 3 - second, `Junte primeiro: ${first} + 3 = ${first + 3}. Depois tire ${second}, ficando com ${first + 3 - second}.`, first + 3, first - second, first + 3 + second);
    }],
  ]),
  "2": build("2", [
    ["dezenas-e-unidades", "Dezenas e unidades", "Monte, desmonte e compare números até a casa das centenas.", "Dez unidades formam uma dezena. Dez dezenas formam uma centena. A posição do algarismo ajuda a ler o número.", "Em 34, o 3 vale 30 e o 4 vale 4. Logo, 34 = 30 + 4.", "Separe as centenas, as dezenas e as unidades antes de responder.", (i, level) => {
      const tens = i + 2;
      const ones = 1 + (i * 3) % 9;
      const value = 10 * tens + ones;
      if (level === 0) return numeric(`Qual número tem ${tens} dezenas e ${ones} unidade${ones === 1 ? "" : "s"}?`, value, `Some ${tens * 10} e ${ones}. O número é ${value}.`, 10 * ones + tens, tens * 10, value + 10);
      if (level === 1) return numeric(`Quanto vale o algarismo das dezenas em ${value}?`, tens * 10, `O algarismo ${tens} está na casa das dezenas e vale ${tens} × 10 = ${tens * 10}.`, tens, ones, value);
      const hundreds = 1 + i % 5;
      return numeric(`Que número é formado por ${hundreds * 100} + ${tens * 10} + ${ones}?`, hundreds * 100 + value, `Junte as três partes: ${hundreds * 100} + ${tens * 10} + ${ones} = ${hundreds * 100 + value}.`, value, hundreds * 100 + 10 * ones + tens, hundreds * 100 + tens * 10);
    }],
    ["adicao-e-subtracao", "Adição e subtração", "Calcule juntando, comparando e completando quantidades.", "Separe números em dezenas e unidades. Para descobrir quanto falta entre dois números, você também pode contar do menor até o maior.", "Para calcular 34 + 16, junte 30 + 10 e 4 + 6. Depois junte 40 e 10 para obter 50.", "Experimente usar a próxima dezena como apoio.", (i, level) => {
      const a = 23 + i * 4;
      const b = 17 + i;
      if (level === 0) return numeric(`Uma turma tem ${a} livros. Recebeu mais ${b}. Quantos livros tem agora?`, a + b, `Forme a soma ${a} + ${b}. Juntando dezenas e unidades, o total é ${a + b}.`, a - b, a + b - 10, a + b + 10);
      if (level === 1) return numeric(`Rui tinha ${a} figurinhas e deu ${b}. Quantas sobraram?`, a - b, `Tire ${b} de ${a}: ${a} − ${b} = ${a - b}.`, a + b, a - b + 10, a - b + 1);
      return numeric(`Bia tem ${a} figurinhas e quer chegar a ${a + b}. Quantas faltam?`, b, `Compare o objetivo com o que Bia tem: ${a + b} − ${a} = ${b}.`, a, a + b, b - 1);
    }],
  ]),
  "3": build("3", [
    ["multiplicar-e-dividir", "Multiplicação e divisão", "Faça grupos iguais, repartições e problemas com sobra.", "Multiplicar conta grupos com a mesma quantidade. Dividir pode mostrar quanto cabe a cada grupo. Às vezes uma parte sobra.", "São 4 sacolas com 3 maçãs cada. Temos 4 × 3 = 12 maçãs. Repartir 12 entre 4 sacolas dá 3 por sacola.", "Desenhe os grupos e distribua a mesma quantidade em cada um.", (i, level) => {
      const groups = i + 3;
      const items = 2 + i % 5;
      const total = groups * items;
      if (!level) return numeric(`Há ${groups} caixas com ${items} carrinhos em cada. Quantos carrinhos há?`, total, `Conte ${groups} grupos de ${items}: ${groups} × ${items} = ${total}.`, groups + items, total - groups, total + items);
      if (level === 1) return numeric(`Distribua ${total} pincéis igualmente entre ${groups} mesas. Quantos pincéis ficam em cada mesa?`, items, `Como ${groups} × ${items} = ${total}, cada mesa recebe ${items} pincéis.`, groups, items + 1, items - 1);
      const rest = 1 + i % 2;
      return numeric(`Distribua ${total + rest} cartas entre ${groups} pessoas, dando o máximo possível e a mesma quantidade a cada uma. Quantas cartas sobram?`, rest, `${groups} pessoas recebem ${items} cartas cada, consumindo ${total}. Sobram ${total + rest} − ${total} = ${rest}.`, 0, items, groups);
    }],
    ["horas-e-duracao", "Horas e duração", "Leia horários e calcule o tempo que uma atividade dura.", "Uma hora tem 60 minutos. Para somar minutos a um horário, pense em quanto falta para a próxima hora. O que passar disso entra na hora seguinte.", "De 9h45 a 10h, passam 15 minutos. Até 10h20, passam mais 20. A duração é de 35 minutos.", "Marque hora inicial e final numa linha do tempo.", (i, level) => {
      const hour = 8 + i;
      const minute = 20 + (i % 4) * 5;
      const duration = 65 - minute;
      if (!level) return numeric(`O jogo começou às ${hour}h e terminou às ${hour}h${minute}. Quantos minutos durou?`, minute, `Os dois horários têm a mesma hora. O relógio avançou de 0 até ${minute} minutos.`, hour, 60, 60 - minute);
      if (level === 1) return numeric(`A leitura começou às ${hour}h${minute} e acabou às ${hour + 1}h. Quantos minutos durou?`, 60 - minute, `De ${hour}h${minute} até a próxima hora, faltam 60 − ${minute} = ${60 - minute} minutos.`, minute, duration, 60);
      return numeric(`A sessão começou às ${hour}h${minute} e terminou às ${hour + 1}h05. Qual foi a duração em minutos?`, duration, `Até a próxima hora passam ${60 - minute} minutos. Some mais 5 e obtenha ${duration} minutos.`, 60 - minute, minute + 5, 60 + minute);
    }],
  ]),
  "4": build("4", [
    ["fracoes-do-inteiro", "Frações do inteiro", "Encontre partes iguais de figuras e quantidades.", "O número de baixo da fração diz em quantas partes iguais o inteiro foi dividido. O número de cima diz quantas dessas partes estamos contando.", "Para achar 3/4 de 20, faça 20 ÷ 4 = 5. Depois conte três grupos de 5, que dão 15.", "Primeiro divida pelo número de baixo. Depois conte as partes pedidas.", (i, level) => {
      const denominator = 3 + i % 6;
      const piece = 2 + i;
      const total = denominator * piece;
      const numerator = level + 1;
      return numeric(`Há ${total} peças. ${numerator}/${denominator} delas são verdes. Quantas peças são verdes?`, numerator * piece, `Divida ${total} em ${denominator} grupos de ${piece}. Depois conte ${numerator} grupo${numerator === 1 ? "" : "s"}: ${numerator * piece} peças.`, piece, total - numerator * piece, numerator + piece);
    }],
    ["perimetro", "Perímetro e contorno", "Calcule o comprimento em volta de figuras planas.", "O perímetro é a soma dos comprimentos dos lados. Em um quadrado, os quatro lados são iguais. No retângulo, os lados opostos têm a mesma medida.", "Um retângulo de 8 m por 3 m tem perímetro 8 + 3 + 8 + 3 = 22 m.", "Imagine uma volta em toda a borda. Conte cada lado uma vez.", (i, level) => {
      const length = 6 + i;
      const width = 2 + i % 4;
      if (!level) return numeric(`Um tapete quadrado tem lado de ${length} cm. Qual é o seu perímetro em centímetros?`, length * 4, `Some os quatro lados iguais: 4 × ${length} = ${length * 4} cm.`, length * 2, length * length, length);
      if (level === 1) return numeric(`Uma horta retangular mede ${length} m por ${width} m. Qual é seu perímetro em metros?`, 2 * (length + width), `Some ${length} + ${width} + ${length} + ${width} para obter ${2 * (length + width)} m.`, length + width, length * width, 2 * length);
      return numeric(`Um retângulo tem perímetro de ${2 * (length + width)} m e comprimento de ${length} m. Qual é a largura?`, width, `Metade do perímetro é ${length + width} m. Tire o comprimento ${length} para obter ${width} m.`, length, length + width, 2 * width);
    }],
  ]),
  "5": build("5", [
    ["decimais-e-dinheiro", "Decimais e dinheiro", "Compare preços, calcule totais e encontre o troco.", "Um real corresponde a 100 centavos. Para comparar ou calcular valores, alinhe a vírgula e trate os centavos como as duas casas depois dela.", "De R$ 10,00, tire R$ 6,75. Você pode completar de R$ 6,75 a R$ 7,00, depois de R$ 7,00 a R$ 10,00. O troco é R$ 3,25.", "Se preferir, transforme todos os valores em centavos primeiro.", (i, level) => {
      const cents = 125 + 45 * i;
      const money = (value: number) => (value / 100).toFixed(2).replace(".", ",");
      const price = money(cents);
      if (!level) return numeric(`R$ ${price} equivalem a quantos centavos?`, cents, `Multiplique a quantia em reais por 100: R$ ${price} são ${cents} centavos.`, cents * 10, Math.floor(cents / 10), cents + 100);
      if (level === 1) return numeric(`Cada caderno custa R$ ${price}. Quanto custam três cadernos, em reais?`, cents * 3 / 100, `Três cadernos custam 3 × ${cents} = ${cents * 3} centavos, ou R$ ${money(cents * 3)}.`, cents * 2 / 100, cents * 4 / 100, (cents + 300) / 100);
      const paid = 1000 + i * 100;
      return numeric(`Um lanche custa R$ ${price}. Ao pagar com R$ ${money(paid)}, quanto você recebe de troco em reais?`, (paid - cents) / 100, `Calcule ${paid} − ${cents} = ${paid - cents} centavos. Isso dá R$ ${money(paid - cents)}.`, (paid + cents) / 100, (paid - cents - 100) / 100, (paid - cents + 100) / 100);
    }],
    ["area-em-malhas", "Área e malha quadriculada", "Conte quadrados e compare a área de figuras.", "A área mede a superfície. Uma maneira de encontrá-la é contar quantos quadrados unitários cobrem a figura. Para um retângulo, multiplique a quantidade de linhas pela de colunas.", "Uma malha de 4 linhas com 5 quadrados em cada tem 20 quadrados unitários.", "Conte quantas linhas há e quantos quadrados cabem em cada uma.", (i, level) => {
      const rows = i + 3;
      const columns = 4 + i % 5;
      if (!level) return numeric(`Uma malha tem ${rows} linhas de ${columns} quadrados. Quantos quadrados ela contém?`, rows * columns, `São ${rows} × ${columns} = ${rows * columns} quadrados.`, rows + columns, 2 * (rows + columns), rows * columns + columns);
      if (level === 1) return numeric(`Um retângulo tem área de ${rows * columns} m² e um lado de ${columns} m. Qual é a medida do outro lado, em metros?`, rows, `Divida a área pela medida conhecida: ${rows * columns} ÷ ${columns} = ${rows} m.`, columns, rows + 1, rows + columns);
      const cut = 2 * (2 + i % 2);
      return numeric(`Uma malha tem ${rows} × ${columns} quadrados. Recortamos um retângulo de 2 × ${cut / 2} quadrados de um canto. Quantos quadrados restam?`, rows * columns - cut, `A malha inteira tem ${rows * columns} quadrados. Retire os ${cut} do canto para obter ${rows * columns - cut}.`, rows * columns, rows * columns + cut, rows * columns - cut / 2);
    }],
  ]),
  "6": build("6", [
    ["equivalencia-e-fracoes", "Equivalência de frações", "Compare frações e some partes com denominadores diferentes.", "Multiplicar ou dividir numerador e denominador pelo mesmo número mantém o valor da fração. Use denominadores iguais para comparar ou somar partes.", "1/2 = 2/4. Assim, 1/2 + 1/4 = 2/4 + 1/4 = 3/4.", "Tente converter as frações para que as partes tenham o mesmo tamanho.", (i, level) => {
      const denominator = 4 + i;
      const factor = 2 + i % 3;
      const numerator = 1 + i % 3;
      if (!level) return numeric(`Qual numerador completa ${numerator}/${denominator} = ?/${denominator * factor}?`, numerator * factor, `O denominador foi multiplicado por ${factor}. Faça o mesmo com o numerador e obtenha ${numerator * factor}.`, numerator, denominator, numerator + factor);
      const top = numerator * factor;
      const bottom = denominator * factor;
      const sum = top + 1;
      const value = level === 1 ? sum : top - 1;
      const op = level === 1 ? "+" : "−";
      const wrong = level === 1 ? top - 1 : sum;
      return [`Calcule ${numerator}/${denominator} ${op} 1/${bottom}. Qual opção dá o resultado?`, `${value}/${bottom}`, `${wrong}/${bottom}`, `${value}/${bottom + denominator}`, `${value + 3}/${bottom}`, `Use ${numerator}/${denominator} = ${top}/${bottom}. Com os denominadores iguais, calcule ${top} ${op} 1 = ${value}.`];
    }],
    ["angulos", "Ângulos e giros", "Use o giro completo e o ângulo reto como referências.", "Um giro inteiro mede 360°. Meia volta mede 180° e um quarto de volta mede 90°. Ângulos menores que 90° são agudos, e entre 90° e 180° são obtusos.", "Ao virar 90° para a direita, o corpo fez um quarto de volta.", "Use 90°, 180° e 360° como pontos de referência.", (i, level) => {
      if (!level) {
        const angles = [18, 35, 47, 78, 99, 112, 136, 161];
        const angle = angles[i];
        const type = angle < 90 ? "Agudo" : "Obtuso";
        return [`Como se classifica um ângulo de ${angle}°?`, type, angle < 90 ? "Obtuso" : "Agudo", "Reto", "Raso", `${angle}° é ${angle < 90 ? "menor" : "maior"} que 90°${angle > 90 ? " e menor que 180°" : ""}. Por isso é ${type.toLowerCase()}.`];
      }
      const angle = 20 + i * 7;
      const total = level === 1 ? 90 : 180;
      return numeric(`Um giro de ${angle}° já foi feito. Quantos graus faltam para completar ${total === 90 ? "um quarto de volta" : "meia volta"}?`, total - angle, `Faltam ${total} − ${angle} = ${total - angle}°.`, angle, total + angle, 360 - angle);
    }],
  ]),
  "7": build("7", [
    ["numeros-inteiros", "Números inteiros", "Calcule variações com valores positivos e negativos.", "Na reta numérica, os valores aumentam para a direita. Somar um positivo desloca para a direita. Somar um negativo equivale a ir para a esquerda.", "Se a temperatura está em −3 °C e sobe 7 °C, ela vai para 4 °C.", "Desenhe uma reta e conte as passagens pelo zero.", (i, level) => {
      const start = -2 - i;
      const delta = 5 + i * 2;
      if (!level) return numeric(`A temperatura estava em ${start} °C e subiu ${delta} °C. Quanto marca agora?`, start + delta, `Some o aumento: ${start} + ${delta} = ${start + delta} °C.`, start - delta, -start + delta, delta);
      if (level === 1) return numeric(`Um elevador está no andar ${i + 1}. Ele desce ${delta} andares. Em qual andar para, considerando o térreo como 0?`, i + 1 - delta, `Subtraia ${delta} do andar inicial: ${i + 1} − ${delta} = ${i + 1 - delta}.`, delta - i - 1, -delta, i + 1 + delta);
      return numeric(`A temperatura foi de ${start} °C para ${delta} °C. De quantos graus foi o aumento?`, delta - start, `São ${-start} graus do ponto inicial até zero e mais ${delta} a partir de zero. O aumento é ${delta - start} °C.`, delta + start, delta, start - delta);
    }],
    ["proporcionalidade", "Razões e proporções", "Descubra como uma quantidade muda quando outra varia.", "Duas grandezas são diretamente proporcionais quando crescem no mesmo fator. Calcular o valor de uma unidade costuma ajudar.", "Se quatro metros custam R$ 20, um metro custa R$ 5. Sete metros custam R$ 35.", "Encontre primeiro o valor para uma unidade ou a quantidade de vezes que o grupo se repete.", (i, level) => {
      const group = i + 3;
      const per = 4 + i % 5;
      if (!level) return numeric(`Uma gráfica usa ${per} folhas por caderno. Quantas folhas usa em ${group} cadernos?`, group * per, `Multiplique o uso por caderno pelo número de cadernos: ${per} × ${group} = ${group * per}.`, group + per, group * per - per, group * per + group);
      const total = group * per;
      const wanted = group + 2;
      if (level === 1) return numeric(`${group} porções usam ${total} copos de água. Quantos copos são usados em ${wanted} porções da mesma receita?`, wanted * per, `Cada porção usa ${total} ÷ ${group} = ${per} copos. Para ${wanted} porções, use ${wanted * per} copos.`, total, total + 2, wanted * per + per);
      return numeric(`Uma maquete tem escala 1:${per * 100}. Uma parede mede ${group} cm na maquete. Qual é a medida real em metros?`, group * per, `Um centímetro na maquete representa ${per * 100} cm reais, ou ${per} m. Então ${group} cm representam ${group * per} m.`, group * per * 100, group + per, per);
    }],
  ]),
  "8": build("8", [
    ["sistemas-lineares", "Sistemas de equações", "Combine duas informações para encontrar duas incógnitas.", "Cada equação é uma condição. O par solução precisa satisfazer as duas. Use adição, subtração ou substituição para eliminar uma incógnita.", "Se x + y = 10 e x − y = 2, somamos as equações e obtemos 2x = 12. Então x = 6 e y = 4.", "Elimine uma letra combinando as equações ou substitua uma expressão conhecida.", (i, level) => {
      const y = 2 + i;
      const x = y + 2 + (i % 4);
      if (!level) return numeric(`Se x + y = ${x + y} e y = ${y}, quanto vale x?`, x, `Substitua y por ${y}. Então x = ${x + y} − ${y} = ${x}.`, y, x + y, x + y + y);
      if (level === 1) return numeric(`Resolva x + y = ${x + y} e x − y = ${x - y}. Qual é o valor de x?`, x, `Somando as equações, 2x = ${2 * x}. Divida por 2: x = ${x}.`, y, x + y, x - y);
      return numeric(`Foram vendidos ${x + y} ingressos. Os inteiros custam R$ 10 e as meias custam R$ 5. A arrecadação foi R$ ${10 * x + 5 * y}. Quantos ingressos inteiros foram vendidos?`, x, `Se todos fossem meias, seriam R$ ${5 * (x + y)}. A diferença é R$ ${5 * x}, com R$ 5 a mais por inteiro. Divida por 5: ${x}.`, y, x + y, x - y);
    }],
    ["probabilidade", "Probabilidade", "Compare resultados possíveis em sorteios e eventos simples.", "Quando todos os resultados são igualmente prováveis, divida a quantidade de casos favoráveis pelo total de casos. Observe se um objeto sorteado volta ao grupo antes do próximo sorteio.", "Com 3 fichas verdes em um saco de 10 fichas iguais, a chance de tirar uma verde é 3/10, ou 30%.", "Conte os casos possíveis do sorteio em questão e quantos satisfazem a condição.", (i, level) => {
      const blue = 2 + i;
      if (!level) return numeric(`Há ${blue} fichas azuis entre 10 fichas iguais. Qual é a chance de tirar uma azul, em porcentagem?`, blue * 10, `O total é 10. Multiplique ${blue}/10 por 100 para obter ${blue * 10}%.`, blue, (10 - blue) * 10, (blue + 1) * 10);
      const total = 14 + i;
      const remaining = level === 1 ? blue : blue - 1;
      const denominator = level === 1 ? total : total - 1;
      const statement = level === 1
        ? `Há ${blue} fichas azuis entre ${total}. Qual expressão representa a chance de tirar uma azul?`
        : `Um saco tem ${blue} fichas azuis em um total de ${total}. Uma azul foi tirada e ficou fora do saco. Qual expressão dá a chance de a próxima ser azul?`;
      return [statement, `${remaining}/${denominator}`, `${remaining}/${denominator + 1}`, `${remaining + 1}/${denominator}`, `${remaining}/${denominator - 1}`, `No momento do sorteio, há ${remaining} fichas azuis em um total de ${denominator}. A chance é ${remaining}/${denominator}.`];
    }],
  ]),
  "9": build("9", [
    ["funcoes-afins", "Função afim", "Calcule valores e interprete a taxa de variação.", "Uma função afim tem a forma f(x) = ax + b. O valor inicial é b. A cada unidade acrescentada a x, a função aumenta ou diminui a unidades.", "Se uma corrida custa C(x) = 3x + 6, são R$ 6 de tarifa fixa e R$ 3 por quilômetro.", "Identifique o valor fixo e o valor que se repete por unidade.", (i, level) => {
      const a = 2 + i;
      const b = 5 + 2 * i;
      const x = 3 + i % 5;
      if (!level) return numeric(`Se f(x) = ${a}x + ${b}, qual é o valor de f(${x})?`, a * x + b, `Substitua x por ${x}: ${a} × ${x} + ${b} = ${a * x + b}.`, a * x, b + x, a + b);
      if (level === 1) return numeric(`C(x) = ${a}x + ${b} dá o preço em reais de uma corrida de x km. Quanto o preço aumenta quando a distância cresce 2 km?`, a * 2, `Cada quilômetro acrescenta R$ ${a}. Em 2 km, o aumento é R$ ${2 * a}. A parte fixa permanece a mesma.`, a, b, a * 2 + b);
      return numeric(`Uma corrida custa C(x) = ${a}x + ${b} reais. Se o total foi R$ ${a * x + b}, quantos quilômetros foram percorridos?`, x, `Tire a tarifa fixa, ficando com R$ ${a * x}. Divida pelo custo por quilômetro, ${a}, para obter ${x} km.`, x + b, a, x * a);
    }],
    ["pitagoras", "Teorema de Pitágoras", "Calcule comprimentos em triângulos retângulos.", "Em um triângulo retângulo, a hipotenusa fica em frente ao ângulo reto. Seu quadrado é a soma dos quadrados dos outros dois lados, os catetos.", "Com catetos de 3 m e 4 m, o quadrado da hipotenusa vale 9 + 16 = 25. A hipotenusa mede 5 m.", "Identifique a hipotenusa. Use os quadrados dos lados antes de tirar a raiz.", (i, level) => {
      const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
      const [a, b, c] = triples[i % 4].map((value) => value * (i < 4 ? 1 : 2));
      if (!level) return numeric(`Um triângulo retângulo tem catetos de ${a} cm e ${b} cm. Qual é a hipotenusa, em centímetros?`, c, `${a}² + ${b}² = ${c * c}. A raiz quadrada de ${c * c} é ${c}.`, a + b, b, c * c);
      if (level === 1) return numeric(`Uma escada de ${c} m encosta numa parede vertical. O pé está a ${a} m da parede. A que altura a ponta encosta?`, b, `A escada é a hipotenusa. A altura ao quadrado é ${c}² − ${a}² = ${b * b}. A altura é ${b} m.`, c - a, a + c, c);
      return numeric(`Um terreno retangular tem diagonal de ${c} m e largura de ${a} m. Qual é a área em metros quadrados?`, a * b, `A diagonal é a hipotenusa. O comprimento é √(${c}² − ${a}²) = ${b} m. A área é ${a} × ${b} = ${a * b} m².`, a * c, b * c, a + b);
    }],
  ]),
};
