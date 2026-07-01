import { useState } from "react";
import "./App.css";
import Form from "./Components/Form";
import Logo from "./Components/Logo";
import PakagingList from "./Components/PakagingList";
import Stats from "./Components/Stats";

function App() {
  const [itemList, setItemList] = useState([]);

  return (
    <>
      <Logo />
      <Form  itemList={itemList} setItemList={setItemList} />
      <PakagingList itemList={itemList} setItemList={setItemList} />
      <Stats itemList={itemList} />
    </>
  );
}

export default App;