import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

const Item = ({ item }) => {
  return (
    <tr className="p-3 text-[#0e2954]">
      <td className="p-5 flex items-center gap-6">
        <img src={item.image} className="w-24 h-24 " />
        <span>{item.description}</span>
      </td>

      <td className="p-5 text-center">${item.currentBidPrice}</td>
      <td className="p-5 text-center">{item.timeLeft} Left</td>
      <td className="p-5 text-center">
        <FontAwesomeIcon icon={faHeart} className="w-7" />
      </td>
    </tr>
  );
};

export default Item;
