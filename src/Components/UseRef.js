import React, { useRef, useState } from 'react';

function UseRef() {
  let inputRef = useRef(null);
  const [renderCount, setRenderCount] = useState(0);

  // This console.log will only show when the component actually re-renders
  console.log("Component rendered!");

  function controlInput() {
    // Changes made to inputRef will not cause a re-render
    inputRef.current.value = "abc";
    inputRef.current.style.color = "red";
    inputRef.current.focus();
    console.log("Control Input Function Called (useRef)");
  }

  function incrementRenderCount() {
    // Updating state causes a re-render
    setRenderCount(renderCount + 1);
    console.log("Increment Render Count Function Called (useState)");
  }

  return (
    <div className="App">
      <h1>useRef in React</h1>
      <input type="text" ref={inputRef} />
      <button onClick={() => controlInput()}>Handle Input</button>
      <button onClick={() => incrementRenderCount()}>Trigger Re-render</button>
      <p>Render Count: {renderCount}</p>
    </div>
  );
}

export default UseRef;
