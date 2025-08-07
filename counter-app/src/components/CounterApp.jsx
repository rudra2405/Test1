import React from "react";
import { useState } from "react";
export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2> Counter App</h2>
      <div className="count">{count}</div>
      <div className="btn-group">
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}
