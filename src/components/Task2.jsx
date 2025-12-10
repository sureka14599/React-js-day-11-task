import React, { useEffect, useState } from "react";

function Task2() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Task2 - count changed:", count);
  }, [count]);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </>
  );
}

export default Task2;
