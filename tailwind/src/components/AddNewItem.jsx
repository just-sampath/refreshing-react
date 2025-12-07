import { useState } from "react";
import { Card } from "./Card.jsx";

export function AddNewItem() {
    const [items, setItems] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [descriptionValue, setDescriptionValue] = useState("");

    const setItemValue = () => {
        setItems([...items, { title: inputValue, description: descriptionValue }]);
    };

    return (
        <>
            <h3 className="text-center text-teal-500">Please enter your item title:</h3>
            <input className="bg-white dark:bg-gray-800 rounded-lg ring shadow-xl ring-gray-900/5" type="text" onChange={(e) => setInputValue(e.target.value)}></input>
            <br />
            <br />
            <h3 className="text-center text-teal-500">Please enter your item description:</h3>
            <input className="bg-white dark:bg-gray-800 rounded-lg ring shadow-xl px-6 py-8 ring-gray-900/5" type="text" onChange={(e) => setDescriptionValue(e.target.value)}></input>
            <br />
            <br />
            <button type="submit" onClick={setItemValue}>Add Item</button>
            <br />
            <br />
            <h2 className="text-center text-4xl font-light text-teal-300">YOUR PENDING LIST</h2>
            {items.map((item) => <Card cardName={item.title} cardDescription={item.description} />)}
        </>
    );
}