"use client";

import { useState } from "react";

export default function CounterDemo({ initial }: { initial: number }) {
  const [count, setCount] = useState(initial);
  return (
    <div className="counter-demo">
      <div><span className="counter-label">Client Component</span><strong aria-live="polite">{count}</strong></div>
      <div className="counter-actions">
        <button type="button" onClick={() => setCount(count - 1)} aria-label="Diminuir contador">−</button>
        <button type="button" onClick={() => setCount(count + 1)} aria-label="Aumentar contador">+</button>
        <button type="button" onClick={() => setCount(initial)}>Reiniciar</button>
      </div>
    </div>
  );
}
