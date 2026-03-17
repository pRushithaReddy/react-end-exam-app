import React, { useState } from "react";
import "./App.css";

function App() {
  // state for count
  const [count, setCount] = useState(0);

  // function to increase count
  const increaseCount = () => {
    setCount(count + 1);
  };

  return (
    <main>
      <div className="container">
        <h2>Counter Component</h2>

        <p>Current Count: {count}</p>

        <button onClick={increaseCount}>
          Increase
        </button>
      </div>
    </main>
  );
}

export default App