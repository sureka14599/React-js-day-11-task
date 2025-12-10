import React, { useEffect, useState } from "react";

function Task7() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const url = "https://jsonplaceholder.typicode.com/users";

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log("Task7 - users:", data);
        setUsers(data);
      })
      .catch((error) => {
        console.error("Task7 - error:", error);
      });
  }, []);

  return (
    <>
      <p>Users from API:</p>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.id} - {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </>
  );
}

export default Task7;
