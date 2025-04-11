import React, { useEffect, useState } from "react";

const Items = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("auction.json")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  return <div></div>;
};

export default Items;
