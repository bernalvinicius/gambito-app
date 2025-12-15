import { memo } from 'react';

interface CounterProps {
  count: number;
  increment: () => void;
  decrement: () => void;
}

function Counter({ count, increment, decrement }: CounterProps) {
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => increment()} aria-label="Incrementar contador">+</button>
      <button onClick={() => decrement()} aria-label="Decrementar contador">-</button>
    </div>
  );
}

export default memo(Counter);
