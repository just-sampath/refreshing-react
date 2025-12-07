import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addItems = () => {
    setItems([...items, inputValue]);
  };
  /**
   * CORE LEARNINGS:
   * 1. Think outside box; Think about how to do it in HTML, CSS and then think in react
   * 2. Check for what we are setting in the state
   * 3. Keep in mind and exploit the {}.
   * 3.1. The `{}` is used to evaluate an expression and it's depth
   */
  return (
    <>
      <h1 style={{ textAlign: 'center' }}>TODO APP</h1 >
      <h2>Here are your Items:</h2>
      <ul>
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <input type="text" onChange={(e) => setInputValue(e.target.value)}></input>{"\n"}
      <button onClick={addItems}>Add Item</button>
    </>
  );
}

export default App;
