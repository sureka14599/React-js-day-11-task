import React, { useEffect, useState } from "react";

function Task13() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const url = "https://jsonplaceholder.typicode.com/users";

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        console.log("Task13 - users:", data);
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Task13 - error:", error);
        setErrorMsg("Error fetching users.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (errorMsg) {
    return <p>{errorMsg}</p>;
  }

  return (
    <>
      <p>Data loaded:</p>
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

export default Task13;
