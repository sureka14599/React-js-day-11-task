import React, { useEffect, useState } from "react";

function Task8() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!shouldFetch) return;

    const url = "https://jsonplaceholder.typicode.com/users";

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log("Task8 - button fetch users:", data);
        setUsers(data);
        setShouldFetch(false);
      })
      .catch((error) => {
        console.error("Task8 - error:", error);
        setShouldFetch(false);
      });
  }, [shouldFetch]);

  return (
    <>
      <button onClick={() => setShouldFetch(true)}>Fetch Users</button>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.id} - {user.name}
          </li>
        ))}
      </ul>
    </>
  );
}

export default Task8;
