import { useState } from "react";

import GenerateRandomNumber from "../utils/GenerateRandomNumber";


function RandomNumber(props) {
    const [randomNum, setRandomNum] = useState(0);

    const randomNumSet = () => {
        setRandomNum(GenerateRandomNumber(props.maxValue));
    };
    return (
        <>
            <h1>{randomNum}</h1>
            <button onClick={randomNumSet}>Generate random number</button>
        </>
    );
}

export default RandomNumber;
