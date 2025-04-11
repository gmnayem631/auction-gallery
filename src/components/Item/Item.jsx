import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

const Item = ({ item }) => {
  return (
    <tr>
      <td>{item.description}</td>
      <td>${item.currentBidPrice}</td>
      <td>${item.timeLeft} Left</td>
      <td>
        <FontAwesomeIcon icon={faHeart} className="w-7" />
      </td>
    </tr>
  );
};

export default Item;
