import { useState } from "react";

const Form = ({itemList, setItemList}) => {
  const [itemNumber, setItemNumber] = useState(1);
  const [itemData, setItemData] = useState();

  const itemNumHandler = (value) =>{
    setItemNumber(value)
    }

   const itemDataHandler = (value) =>{
    setItemData(value)
    }

  const addHandler =()=>{
    const newList = [...itemList]
    newList.push(
      {
        id:Date.now(),
        itNu: itemNumber,
        itData: itemData,
        isPacked: false,
      }
    )
    setItemList(newList)
    
  }

  return (
    <div>
      <div
        style={{
          background: "#145465",
          padding: "10px",
          display: "flex",
          justifyContent: "center",
          gap: "4px",
        }}
      >
        <p
          style={{
            marginTop: "4px",
            marginRight: "10px",
          }}
        >
          what do you need for your trip?
        </p>

        <select
          style={{
            borderRadius: "8px",
            padding: "4px",
            width: "65px",
            textAlign: "center",
          }}  value={itemNumber} onChange={(e)=>itemNumHandler(e.target.value)}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>

        <input
          style={{
            padding: "5px",
            borderRadius: "8px",
          }}
          type="text"
          placeholder="item..." onChange={(e)=>itemDataHandler(e.target.value)}
        />

        <button
          style={{
            borderRadius: "8px",
            padding: "5px",
            width: "65px",
            background: "#e9754f",
          }}  onClick={addHandler}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default Form;