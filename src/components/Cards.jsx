
import React from "react";
import { Link } from "react-router-dom";

function Cards({ image, title, price, id }) {
  return (
    <Link
      to={`/CradDetail/${id}`}
      className="w-full min-w-0 h-[240px] xs:h-[260px] sm:h-[280px] md:h-[300px]
      p-2 sm:p-3 shadow-lg rounded-xl
      transition-all duration-300 ease-in-out
      hover:scale-[1.03] hover:shadow-2xl
      box-border flex flex-col overflow-hidden bg-white"
    >
     
      <div className="h-[65%] sm:h-[72%] w-full flex justify-center items-center">
        <img
          className="h-full w-full object-contain"
          src={image}
          alt={title}
        />
      </div>

      
      <p className="text-xs sm:text-sm md:text-base mt-2 line-clamp-2 text-gray-700">
        {title}
      </p>

     
      <p className="text-sm sm:text-base font-bold mt-auto text-blue-700">
        {price}$
      </p>
    </Link>
  );
}

export default Cards;
