import React, { useState } from "react";

function Task10() {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <button onClick={() => setVisible((prev) => !prev)}>
        {visible ? "Hide Text" : "Show Text"}
      </button>
      {visible && <p>We need to use all effects.</p>}
    </>
  );
}

export default Task10;
