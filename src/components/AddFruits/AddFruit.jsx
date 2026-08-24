import React, { useState } from 'react'
import styles from "./AddFruit.module.css";

function AddFruit(props) {
    const [value, setValue] = useState("");

    const valueHandler = (event) =>{
        setValue(event.target.value);
        
    }

    const addNewFruitBtnHandler = () => {
        props.addFruitHandler(value)
        setValue("");
    }
    return (
        <div className={styles.todoTop}>
            <input type="text" placeholder="Enter new fruit" value={value} onChange={valueHandler}/>
            <button onClick={addNewFruitBtnHandler}>Add New Fruit</button>
        </div>
    )
}

export default AddFruit
