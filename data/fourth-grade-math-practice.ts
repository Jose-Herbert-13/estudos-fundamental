type Example = [prompt: string, answer: number, errors: [number, number, number], explanation: string];
type Exercise = (step: number) => Example;
const cents = (value: number) => `R$ ${(value / 100).toFixed(2).replace(".", ",")}`;
const integer = (value: number) => value.toLocaleString("pt-BR");

const exercises: Record<string, Exercise[]> = {
  "operacoes-fracoes-financas": [
    (s) => {
      const digit = s + 2;
      const number = digit * 10000 + 4608;
      return [`No número ${integer(number)}, qual é o valor do algarismo ${digit} na primeira posição?`,
        digit * 10000, [digit * 1000, digit * 100, digit], `Ele ocupa a ordem das dezenas de milhar. Multiplique ${digit} por 10.000.`];
    },
    (s) => {
      const units = s + 2;
      return [`Para calcular 4 × ${20 + units}, você separou a segunda parcela em 20 + ${units}. Qual é o produto?`,
        80 + 4 * units, [80 + units, 20 + 4 * units, 80 + 2 * units], `Distribua o 4 nas duas parcelas. Some 80 e ${4 * units}.`];
    },
    (s) => {
      const quotient = s + 3;
      return [`Você tem ${7 * quotient + 3} figurinhas. Quantos pacotes completos de 7 consegue montar?`,
        quotient, [quotient + 1, quotient + 2, quotient - 1], `${7 * quotient + 3} = 7 × ${quotient} + 3. As 3 que sobram não completam outro pacote.`];
    },
    (s) => {
      const part = s + 1;
      return [`Uma garrafa tem 100 mL. Se você usar ${part}/10 do conteúdo, quantos mililitros vai usar?`,
        part * 10, [part, part * 10 + 10, part * 10 - 1], `Um décimo de 100 mL vale 10 mL. Use ${part} grupos de 10 mL.`];
    },
    (s) => {
      const factor = s + 2;
      return [`Que número pode ficar no quadrado em 8 × □ = ${8 * factor}?`,
        factor, [factor - 1, factor + 1, factor + 2], `Divida ${8 * factor} por 8 para encontrar o fator. Confirme multiplicando o resultado por 8.`];
    },
    (s) => {
      const remainder = (s % 4) + 1;
      const number = 5 * (s + 3) + remainder;
      return [`Qual é o resto da divisão de ${number} por 5?`,
        remainder, [0, remainder + 1, remainder + 2], `${number} = 5 × ${s + 3} + ${remainder}. A parcela que sobra é o resto.`];
    },
    (s) => {
      const price = 1045 + s * 37;
      const change = 2000 - price;
      return [`Você pagou com R$ 20,00 por um livro de ${cents(price)}. Qual é o troco em centavos?`,
        change, [change + 100, change - 100, change + 10], `Subtraia ${price} de 2.000 centavos. O resultado, ${change} centavos, equivale a ${cents(change)}.`];
    },
  ],
  "mapas-angulos-e-graficos": [
    (s) => {
      const distance = s + 3;
      return [`Você saiu da praça, andou ${distance} quadras a leste e voltou 2 quadras a oeste. A quantas quadras da praça parou?`,
        distance - 2, [distance, distance + 2, distance - 1], `Os deslocamentos são opostos. Subtraia 2 do número de quadras andadas a leste.`];
    },
    (s) => {
      const count = s + 2;
      return [`Cada prisma triangular tem duas bases triangulares. Quantas bases triangulares há em ${count} prismas separados?`,
        2 * count, [count, 3 * count, 2 * count + 1], `Conte duas bases para cada prisma. São 2 × ${count}.`];
    },
    (s) => {
      const distance = s + 4;
      return [`Um ponto está a ${distance} cm de um eixo. A imagem do ponto está no outro lado, em simetria. Qual é a distância entre os dois pontos em centímetros?`,
        2 * distance, [distance, 2 * distance - 1, 3 * distance], `O eixo fica no meio. Some ${distance} cm de cada lado.`];
    },
    (s) => {
      const side = s + 3;
      return [`Um pátio retangular mede ${side} m por 7 m. Qual é a área em metros quadrados?`,
        side * 7, [side * 7 + 1, side * 5, side * 7 - 1], `Organize 7 linhas com ${side} quadrados de 1 m² por linha. Multiplique ${side} por 7.`];
    },
    (s) => {
      const end = 5 + 4 * s;
      return [`Um passeio começou às 10h50 e acabou às 11h${String(end).padStart(2, "0")}. Quantos minutos durou?`,
        10 + end, [end, end + 20, end + 1], `Passaram 10 minutos até 11h e mais ${end} minutos depois.`];
    },
    (s) => {
      const drawings = s + 2;
      return [`Num gráfico, cada estrela representa 4 votos. Quantos votos representam ${drawings} estrelas?`,
        4 * drawings, [drawings, 4 * drawings - 1, 4 * drawings + 1], `Multiplique a quantidade de estrelas pelo valor informado na legenda.`];
    },
  ],
};

export function fourthGradeMathExamples(module: string, section: number) {
  const exercise = exercises[module]?.[section];
  return exercise ? Array.from({ length: 8 }, (_, step) => exercise(step)) : [];
}
