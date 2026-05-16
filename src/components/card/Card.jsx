import React from "react";

function Card({ title, description }) {
  return (
    <div className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition bg-white">

      <h3 className="text-xl font-semibold text-[#111827]">
        {title}
      </h3>

      <p className="mt-3 text-gray-600 leading-7">
        {description}
      </p>

    </div>
  );
}

export default Card;