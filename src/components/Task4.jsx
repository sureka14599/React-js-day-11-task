import React, { useEffect } from "react";

function Task4() {
  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  return <p>Check the console for &quot;Component Mounted&quot; logged once.</p>;
}

export default Task4;
