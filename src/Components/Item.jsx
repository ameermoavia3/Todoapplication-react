import { useState } from "react";



const Item = ({ itemLi, itemList, setItemList}) => {

  const packetHandler = (bool)=> {
    const array1 = itemList.map((singleItem)=> {
     return singleItem.id === itemLi.id ? {
      ...itemLi,
       isPacked: bool }: singleItem
     
    })
    setItemList(array1)
  }
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
      }}
    >

      <input type="checkbox" onChange={(e)=>packetHandler(e.target.checked)} />
       <p style={{
        textDecoration: itemLi.isPacked ? "line-through":"none"  }}>
        {itemLi.itNu} - {itemLi.itData}
      </p>

      <button
        style={{
          height: "15px",
          width: "15px",
          fontSize: "10px",
          textDecoration: "line-through",
        }}
      >
        X
      </button>
    </div>
  );
};

export default Item;