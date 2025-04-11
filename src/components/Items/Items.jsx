import React, { useEffect, useState } from "react";
import Item from "../Item/Item";

const Items = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("auction.json")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  return (
    <div className="bg-white rounded-3xl">
      <table className="border-collapse p-5 w-full">
        <thead>
          <tr>
            <th className="p-3">Items</th>
            <th className="p-3">Current Bid</th>
            <th className="p-3">Time Left</th>
            <th className="p-3">Bid Now</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <Item item={item}></Item>
          ))}
          ;
        </tbody>
      </table>
    </div>
  );
};

export default Items;
