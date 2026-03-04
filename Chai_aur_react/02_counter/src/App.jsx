import { useState } from "react";
import "./App.css";

function App() {
  // let counter = 5;
  let [counter, setCounter]=useState(0)
  const addValue = () => {
    console.log("Clicked ", counter);
    if(counter<20){
    setCounter(prevCounter => prevCounter+1)
    setCounter(prevCounter => prevCounter+1)
    setCounter(prevCounter => prevCounter+1)
    setCounter(prevCounter => prevCounter+1)
    }
  };
    const removeValue =()=>{
     if(counter>0)
     { counter=counter-1
      setCounter(counter)}
    }

  return (
    <>
      <h1>chai aur react</h1>
      <h2>Counter value {counter}</h2>

      <button onClick={addValue}> Add Value  {counter}</button>
      <br />
      <br />
      <button
      onClick={removeValue}
      >Remove Value {counter}</button>
    </>
  );
}

export default App;
