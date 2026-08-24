import React, { useState } from "react";
import styles from "./Fruit.module.css";

function Fruit(props) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(props.fruit.name);

  const editHandler = () => setIsEditing(true);
  const cancelHandler = () => {
    setValue(props.fruit.name);
    setIsEditing(false);
  };
  const saveHandler = () => {
    props.updateFruitHandler(props.fruit.id, value);
    setIsEditing(false);
  };
  const deleteHandler = () => {
    props.deleteFruitHandler(props.fruit.id);
  };

  return (
    <div className={styles.item}>
      {isEditing ? (
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      ) : (
        <span>{props.fruit.name}</span>
      )}

      <div className={styles.btns}>
        <button onClick={editHandler}>Edit</button>
        <button onClick={deleteHandler}>Delete</button>
      </div>

      {isEditing && (
        <div className={styles.btns}>
          <button onClick={cancelHandler}>Cancel</button>
          <button onClick={saveHandler}>Save</button>
        </div>
      )}
    </div>
  );
}

export default Fruit;
