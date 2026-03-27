import React from "react";

const MinusButton = ({onClick}) => {
        console.log("MinusButton rendered");

  return <button onClick={onClick}> - </button>;
};

export default MinusButton;
