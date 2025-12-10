import React, { useEffect, useState } from "react";

function Task3() {
  const [value, setValue] = useState("");

  useEffect(() => {
    console.log("Task3 - input value:", value);
  }, [value]);

  return (
    <>
      <p>Type in the input to see logs in console.</p>
      <input
        type="text"
        placeholder="Type here..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </>
  );
}

export default Task3;
