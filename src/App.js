import React, { useState } from "react";

function App() {
  // Counter state
  const [count, setCount] = useState(0);

  // Message state
  const [message, setMessage] = useState("");

  // Increase counter
  const increaseCount = () => {
    setCount(count + 1);
  };

  // Decrease counter
  const decreaseCount = () => {
    setCount(count - 1);
  };

  // Reset counter
  const resetCount = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Counter App</h1>

      {/* Display Counter */}
      <h2>Counter: {count}</h2>

      {/* Buttons */}
      <button onClick={increaseCount}>Increase</button>
      <button onClick={decreaseCount} style={{ marginLeft: "10px" }}>
        Decrease
      </button>
      <button onClick={resetCount} style={{ marginLeft: "10px" }}>
        Reset
      </button>

      {/* Conditional Rendering */}
      {count >= 5 && (
        <h3 style={{ color: "green" }}>Goal Reached!</h3>
      )}

      <hr style={{ margin: "30px" }} />

      {/* Input Field */}
      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {/* Live Display */}
      <h3>Your Message: {message}</h3>
    </div>
  );
}

export default App;