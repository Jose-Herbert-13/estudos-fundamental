import { LuCheck, LuX } from "react-icons/lu";
import type { Question } from "@/types/question";

export default function QuestionCard({ question, onSelect, selectedOption, checked }: {
  question: Question;
  onSelect: (index: number) => void;
  selectedOption: number | null;
  checked: boolean;
}) {
  return (
    <fieldset className="options" disabled={checked}>
      <legend className="sr-only">Escolha uma alternativa</legend>
      {question.options.map((option, index) => {
        const correct = checked && index === question.correctAnswer;
        const wrong = checked && index === selectedOption && !correct;

        return (
          <label key={index} className={`option ${correct ? "option-correct" : wrong ? "option-wrong" : ""}`}>
            <input type="radio" name="answer" checked={selectedOption === index} onChange={() => onSelect(index)} />
            <span className="option-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
            <span>{option}</span>
            {correct && <LuCheck className="option-status" aria-label="Resposta correta" />}
            {wrong && <LuX className="option-status" aria-label="Sua resposta incorreta" />}
          </label>
        );
      })}
    </fieldset>
  );
}
