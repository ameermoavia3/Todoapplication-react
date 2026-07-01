const Stats = ({ itemList }) => {
  return (
    <div>
      <p
        style={{
          background: "#91d5c9",
          padding: "7px",
          textAlign: "center",
        }}
      >
        You have {itemList.length} items on your list, and you already packed{" "}
        {itemList.filter((i) => i.isPacked).length} (
        {Math.round(
          (itemList.filter((i) => i.isPacked).length / itemList.length) * 100,
        ) || 0}
        %)
      </p>
    </div>
  );
};

export default Stats;
