
import { SlMagnifierAdd , SlMagnifierRemove } from "react-icons/sl";
import React, { useState } from "react";
import Container from "../common/Container";

const Countclick = () => {
  const [count, setCount] = useState(0);

  const handleDecrement = () => {
    if (count > 0) setCount(count - 1);
  };

  const handleIncrement = () => {
    if (count < 15) setCount(count + 1);
  };
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="py-20 justify-items-center">
      <Container>
        <button
          className="bg-[#ac1212d0] text-white text-4xl p-4 disabled:opacity-40"
          onClick={handleDecrement}
          disabled={count === 0}
        >
        <SlMagnifierRemove  className="text-[#2E2B1C] gap-5"/> Decrement--
        </button>
        <h2 className="bg-[#19B1A3] text-black text-6xl inline-block p-4 mb-4  opacity-70">
          {count}
        </h2>
        <button
          className="bg-[#4BA31E] text-white text-4xl p-4 disabled:opacity-40"
          onClick={handleIncrement}
          disabled={count === 15}
        >
         <SlMagnifierAdd  className="text-[#2E2B1C]" /> Increment++
        </button>

        <div className="mt-6">
          <button
            className="bg-[#756535] text-white text-2xl px-4 py-1 disabled:opacity-40"
            onClick={handleReset}
            disabled={count === 0}
          >
            Reset
          </button>
        </div>
        
      </Container>
      
    </div>
  );
};

export default Countclick;