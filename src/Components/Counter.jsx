import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    setCount(count - 1);
  };

  const increaseBy5 = () => {
    setCount(count + 5);
  };

  const decreaseBy5 = () => {
    setCount(count - 5);
  };

  return (
    <div class="flex min-h-screen flex-col items-center justify-center bg-gray-400">
      <h1 class="text-4xl font-bold text-gray-800">{count}</h1>
      <button
        onClick={increaseCount}
        class="rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
      >
        Increase
      </button>
      <button
        onClick={decreaseCount}
        class="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
      >
        Decrease
      </button>
      <button
        onClick={increaseBy5}
        class="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
      >
        Increase by 5
      </button>
      <button
        onClick={decreaseBy5}
        class="rounded bg-yellow-500 px-4 py-2 font-bold text-white hover:bg-yellow-700"
      >
        Decrease by 5
      </button>
    </div>
  );
};

export default Counter;
