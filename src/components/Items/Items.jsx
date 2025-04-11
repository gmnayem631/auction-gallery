import React, { useEffect, useState } from "react";
import Item from "../Item/Item";

const Items = ({ handleFavorite }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("auction.json")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  return (
    <div className="bg-white rounded-3xl">
      <table className="border-collapse p-5 w-full mt-8 mb-32">
        <thead>
          <tr>
            <th className="text-left pl-5">Items</th>
            <th className="text-center p-3">Current Bid</th>
            <th className="text-center p-3">Time Left</th>
            <th className="text-center p-3">Bid Now</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <Item
              key={item.id}
              item={item}
              handleFavorite={handleFavorite}
            ></Item>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Items;
