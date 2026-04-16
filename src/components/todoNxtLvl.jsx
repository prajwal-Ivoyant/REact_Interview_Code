import { useState } from "react";
import Navbar from "./Navbar";

const TodoNxtLvl = () => {
  const [input, setInput] = useState();
  const [items, setItems] = useState([]);
  const [isEdit, setIsEdit] = useState(null);

  const handleAdd = () => {
    if (!input.trim()) return;
    if (isEdit !== null) {
      setItems((prev) => {
        return prev.map((item, index) => {
          return index === isEdit ? input : item;
        });
      });
      setIsEdit(null);
    } else {
      setItems((prev) => [...prev, input]);
    }
    setInput("");
  };

  const handleDelete = (i) => {
    const newItems = items.filter((_, index) => i !== index);
    setItems(newItems);
  };

  const handleEdit = (newValue, i) => {
    setInput(newValue);
    setIsEdit(i);
  };

  return (
    <>
      <Navbar />
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAdd}>{isEdit !== null ? "update" : "+Add"}</button>

      <div>
        <ul>
          {items.map((item, i) => (
            <li key={i}>
              {item}
              <button onClick={() => handleEdit(item, i)}>edit</button>
              <button onClick={() => handleDelete(i)}>X</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default TodoNxtLvl;
