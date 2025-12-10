import React, { useEffect, useState } from "react";

function Task1() {
  const [demo, setDemo] = useState("state");

  useEffect(() => {
    console.log("Task1 rendered, demo state:", demo);
  }, [demo]);

  return (
    <>
      <p>
        useState manages component state, like counters or form values, and
        triggers re-renders when the state changes.
      </p>
      <p>
        useEffect runs side effects after render, such as logging, fetching
        data, timers, or updating the document title.
      </p>
      <button onClick={() => setDemo("updated")}>Update demo state</button>
    </>
  );
}

export default Task1;
