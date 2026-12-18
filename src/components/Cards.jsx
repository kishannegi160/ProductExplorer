import React from "react";
import { Link } from "react-router-dom";

function Cards({image,title,price,id}) {
  return (
    <Link to={`/CradDetail/${id}`} className="h-[300px] p-2 shadow-2xl rounded-b-2xl w-[250px]">
      <img className="h-[78%] w-full" src={image} alt="" />
      <p className="text-[16px]">{title.slice(0, 50)}...</p>
      <p>{price}$</p>
    </Link>
  );
}

export default Cards;
