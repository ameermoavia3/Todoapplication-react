import { useState } from "react";
import Item from "./Item";

const PakagingList = ({ itemList, setItemList }) => {
  const [sortItem, setSortItem] = useState("input");

  const sortHandler = (value) => {
    let sortedItems = [...itemList];

    if (value === "description") {
      sortedItems.sort((a, b) => a.itData.localeCompare(b.itData));
    } else if (value === "packed") {
      sortedItems.sort((a, b) => Number(b.isPacked) - Number(a.isPacked));
    }
    setItemList(sortedItems);
  };

  const clearItem = () => {
    setItemList([]);
  };
  return (
    <div id="PakagingList">
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          gap: "35px",
          flexWrap: "wrap",
        }}
      >
        {itemList?.map((itemLi) => (
          <Item
            key={itemLi.id}
            itemLi={itemLi}
            itemList={itemList}
            setItemList={setItemList}
          />
        ))}
      </div>

      <div id="btns">
        <select
          value={sortItem}
          onChange={(e) => {
            setSortItem(e.target.value);
            sortHandler(e.target.value);
          }}
        >
          <option value="input">Sort by Order Input</option>
          <option value="description">Sort by Description</option>
          <option value="packed">Sort by Packed Status</option>
        </select>

        <button onClick={clearItem}>Clear</button>
      </div>
    </div>
  );
};

export default PakagingList;
