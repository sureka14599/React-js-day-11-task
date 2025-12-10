import React, { useEffect } from "react";

function Task6() {
  useEffect(() => {
    const url = "https://jsonplaceholder.typicode.com/users";

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log("Task6 - fetched users:", data);
      })
      .catch((error) => {
        console.error("Task6 - error fetching users:", error);
      });
  }, []);

  return <p>Open console to see fetched user data logged.</p>;
}

export default Task6;
