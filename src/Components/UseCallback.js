import React, { useState, useCallback } from "react";

// Child component that logs the count value
const Logger = ({ handleLog }) => {
  console.log("Logger component re-rendered");
  
  return (
    <div>
      <button onClick={handleLog}>Log Count</button>
    </div>
  );
};

// Child component that increments the count
const Incrementer = ({ handleIncrement }) => {
  console.log("Incrementer component re-rendered");

  return (
    <div>
      <button onClick={handleIncrement}>Increment Count</button>
    </div>
  );
};

// Parent component
const UseCallbackExample = () => {
  const [count, setCount] = useState(0);
  const [item, setItem] = useState(1);

  // Memoize the log function using useCallback
  const handleLog = useCallback(() => {
    console.log("Current count:", count);
  }, [count]); // Dependency on count


  // Memoize the increment function using useCallback
  const handleIncrement = useCallback(() => {
    setCount(count + 1);
  }, [count]); // Dependency on count

  // Log the current count every render
  console.log("Parent component re-rendered");

  return (
    <div className="App">
      <h1>useCallback Example</h1>
      <p>Count: {count}</p>
      <p>Item: {item}</p>
      <Incrementer handleIncrement={handleIncrement} />
      <Logger handleLog={handleLog} />
      <button onClick={() => setItem(item + 1)}>Update Item</button>
    </div>
  );
};

export default UseCallbackExample;
