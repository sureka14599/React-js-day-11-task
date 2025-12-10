import React, { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("Task9 - timer mounted");
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(id);
      console.log("Task9 - timer cleaned up");
    };
  }, []);

  return <p>Timer: {seconds} second(s)</p>;
}

function Task9() {
  const [show, setShow] = useState(true);

  return (
    <>
      <button onClick={() => setShow((prev) => !prev)}>
        {show ? "Hide Timer" : "Show Timer"}
      </button>
      {show && <Timer />}
    </>
  );
}

export default Task9;
