import React, { useState } from "react";
import "./App.css";
const App = () => {
  let [counter, setCounter] = useState(10);

  const subValue = () => {
    setCounter(counter - 1);
  };
  const addValue = () => {
    setCounter(counter + 1);

    console.log("increment", counter); 
  };
  return (
    <>
      <h1>Hooks in React</h1>
      <h3>Counter:{counter}</h3>

      <button onClick={addValue}> +1 </button>
      <button onClick={subValue}> -1 </button>
    </>
  );
};

export default App;
