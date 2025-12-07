import './App.css'
import { AddNewItem } from "./components/AddNewItem.jsx";

function App() {
  return (
    <>
      <h1 className="text-center text-5xl font-medium text-teal-700">TODO APP | Tailwind version</h1>
      <br />
      <br />
      <br />
      <h2 className="text-center text-4xl font-light text-teal-300">ADD NEW ITEMS</h2>
      <AddNewItem />
    </>
  )
}

export default App
