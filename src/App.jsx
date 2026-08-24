import { useState } from "react";
import styles from "./App.module.css";

import AddFruit from "./components/AddFruits/AddFruit";
import Fruits from "./components/Fruits/Fruits";

function App() {
  const [fruits, setFruits] = useState([]);

  const addFruitHandler = (fruit) => {
    setFruits((prevFruits) => {
      const newFruits = [...prevFruits];

      newFruits.push({
        id: newFruits.length + 1,
        name: fruit,
      });

      return newFruits;
    });
  };

  const deleteFruitHandler = (id) => {
    setFruits((prevFruits) => {
      return prevFruits.filter((fruit) => fruit.id !== id);
    });
  };

  const updateFruitHandler = (id, newName) => {
    setFruits((prevFruits) => {
      return prevFruits.map((fruit) => {
        if (fruit.id === id) {
          return {
            ...fruit,
            name: newName,
          };
        }

        return fruit;
      });
    });
  };

  return (
    <header>
      <AddFruit addFruitHandler={addFruitHandler} />

      <Fruits
        fruits={fruits}
        deleteFruitHandler={deleteFruitHandler}
        updateFruitHandler={updateFruitHandler}
      />
    </header>
  );
}

export default App;