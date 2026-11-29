"use client";
import { useState } from 'react';

export default function HeavyComponent() {
  const [count, setCount] = useState(0);
  return (
    <div className="bg-blue-100 p-4 rounded">
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)} className="bg-blue-500 text-white px-4 py-2 rounded">
        Increment
      </button>
    </div>
  );
}
