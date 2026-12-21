"use client";

import { useState } from "react";

export type Exploration = "fractions" | "area";

const models = {
  fractions: {
    title: "Monte três oitavos",
    direction: "Toque em 3 das 8 partes iguais. Cada parte representa um oitavo.",
    rows: 1,
    columns: 8,
    target: 3,
    unit: "Parte",
    correct: "Exato! Três partes selecionadas de um total de oito formam 3/8.",
    count: (selected: number) => `${selected}/8 da barra`,
  },
  area: {
    title: "Cubra um retângulo",
    direction: "Toque nos quadradinhos para cobrir um retângulo de 4 colunas por 3 linhas.",
    rows: 3,
    columns: 4,
    target: 12,
    unit: "Quadradinho",
    correct: "Você cobriu a área inteira. São 3 linhas de 4 quadradinhos, ou 12 unidades quadradas.",
    count: (selected: number) => `${selected} de 12 quadradinhos`,
  },
};

export function LessonExploration({ kind }: { kind: Exploration }) {
  const [selected, setSelected] = useState<number[]>([]);
  const model = models[kind];
  return (
    <div className="lesson-exploration">
      <h3>{model.title}</h3>
      <p>{model.direction}</p>
      <div className={`lesson-manipulative lesson-manipulative-${kind}`} role="group" aria-label={model.title}>
        {Array.from({ length: model.rows * model.columns }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${model.unit} ${index + 1}`}
            aria-pressed={selected.includes(index)}
            onClick={() => setSelected((current) => current.includes(index)
              ? current.filter((part) => part !== index)
              : [...current, index])}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <p role="status">{selected.length === model.target ? model.correct : model.count(selected.length)}</p>
    </div>
  );
}
