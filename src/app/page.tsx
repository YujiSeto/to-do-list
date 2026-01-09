"use client";

import { listReducer } from "@/reducers/listReducer";
import { useReducer, useState } from "react";

const Page = () => {
  const [list, dispatch] = useReducer(listReducer, []);
  const [addField, setAddField] = useState("");

  const handleAddButton = () => {
    if (addField.trim() === "") return false;

    dispatch({
      type: "add",
      payload: { text: addField.trim() },
    });

    setAddField("");
  };

  const handleDoneCheckbox = (id: number) => {
    dispatch({
      type: "toggleDone",
      payload: { id },
    });
  };

  const handleEdit = (id: number) => {
    const item = list.find((it) => it.id === id);
    if (!item) return false;

    const newText = window.prompt("Edit Task", item.text);
    if (!newText || newText.trim() === "") return false;

    dispatch({
      type: "editText",
      payload: { id, newText },
    });
  };

  const handleRemove = (id: number) => {
    if (!window.confirm("Are you sure you want to delete it?")) return false;

    dispatch({
      type: "remove",
      payload: { id },
    });
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-center text-4xl my-4">To-Do List</h1>
      <div className="max-w-2xl mx-auto flex rounded-md bg-gray-900 border border-gray-400 p-4 my-4">
        <input
          type="text"
          className="flex-1 rounded-md border border-white p-3 bg-transparent text-white outline-none"
          placeholder="Type a Task"
          value={addField}
          onChange={(e) => setAddField(e.target.value)}
        />
        <button className="p-4 hover:cursor-pointer" onClick={handleAddButton}>
          Add
        </button>
      </div>
      <ul className="max-w-2xl mx-auto">
        {list.map((item) => (
          <li key={item.id} className="flex items-center p-3 my-3 border-b border-gray-700">
            <input type="checkbox" className="w-6 h-6 mr-4 hover:cursor-pointer" checked={item.done} onChange={() => handleDoneCheckbox(item.id)} />
            <p className={`flex-1 text-lg ${item.done ? "line-through text-gray-500" : ""}`}>{item.text}</p>
            <button onClick={() => handleEdit(item.id)} className="mx-4 text-white hover:text-gray-500 hover:cursor-pointer">
              Edit
            </button>
            <button onClick={() => handleRemove(item.id)} className="mx-4 text-white hover:text-gray-500 hover:cursor-pointer">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Page;
