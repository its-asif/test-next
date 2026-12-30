'use client';

import { useState } from 'react';

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="main">
      <section className="card">
        <span className="eyebrow">Next.js App Router</span>
        <h1>Hello, Next.js!</h1>
        <p>
          Your Next.js project is ready. Edit <code>app/page.jsx</code> to get
          started.
        </p>

        <div className="counter">
          <button onClick={() => setCount((value) => value - 1)} aria-label="Decrease count">
            −
          </button>
          <strong>{count}</strong>
          <button onClick={() => setCount((value) => value + 1)} aria-label="Increase count">
            +
          </button>
        </div>

        <p className="hint">Try clicking the buttons to update the counter.</p>
      </section>
    </main>
  );
}
