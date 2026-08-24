import React from "react";
import styles from "./Fruits.module.css";
import Fruit from "../Fruit/Fruit";

function Fruits(props) {
  return (
    <div className={styles.items}>
      {props.fruits.map((fruit) => (
        <Fruit
          fruit={fruit}
          key={fruit.id}
          deleteFruitHandler={props.deleteFruitHandler}
          updateFruitHandler={props.updateFruitHandler}
        />
      ))}
    </div>
  );
}

export default Fruits;
