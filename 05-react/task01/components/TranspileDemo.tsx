"use client";

import { useState } from "react";
import { CodeBlock } from "./Article";

const examples = [
  {
    label: "Função",
    ts: "function saudar(nome: string): string {\n  return `Olá, ${nome}!`;\n}",
    js: "function saudar(nome) {\n  return `Olá, ${nome}!`;\n}",
  },
  {
    label: "Interface",
    ts: "interface Aluno {\n  nome: string;\n}\nconst aluno: Aluno = { nome: \"Ana\" };",
    js: "const aluno = { nome: \"Ana\" };",
  },
];

export default function TranspileDemo() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  return (
    <div className="demo">
      <div className="demo-controls" aria-label="Escolher exemplo">
        {examples.map((item, index) => <button key={item.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}
      </div>
      <div className="snippet-grid">
        <CodeBlock filename="entrada.ts" code={example.ts}/>
        <CodeBlock filename="saída.js" code={example.js}/>
      </div>
      <p className="demo-note">Exemplos ilustrativos com saída JavaScript moderna. A configuração do compilador pode alterar a saída.</p>
    </div>
  );
}
