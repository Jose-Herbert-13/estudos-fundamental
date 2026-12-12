"use client";

import { gradeKeys, gradeLabel, isGrade, type Grade } from "@/data/grades";

type YearFilter = { value: Grade; onChange: (grade: Grade) => void; all?: false }
  | { value: Grade | "todos"; onChange: (grade: Grade | "todos") => void; all: true };

export function GradeSelect(props: YearFilter) {
  return (
    <label className="grade-select">
      <span>Ano escolar</span>
      <select value={props.value} onChange={(event) => {
        const value = event.target.value;
        if (isGrade(value)) props.onChange(value);
        else if (props.all) props.onChange("todos");
      }}>
        {props.all && <option value="todos">Todos os anos</option>}
        {gradeKeys.map((grade) => <option key={grade} value={grade}>{gradeLabel(grade)}</option>)}
      </select>
    </label>
  );
}
