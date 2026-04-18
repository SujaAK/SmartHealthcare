import React from 'react'

const Cards = ({ heading, cont }) => {
  return (
    <div className="bg-white text-gray-800 p-4 rounded-lg shadow-md w-90 m-4">
      <h2 className="text-xl font-bold mb-2">{heading}</h2>
      <p className="text-sm text-gray-600">{cont}</p>
    </div>
  );
};


export default Cards
