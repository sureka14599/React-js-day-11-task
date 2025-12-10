import React, { useEffect, useState } from "react";

function Task11() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const url = "https://jsonplaceholder.typicode.com/users";
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
      })
      .catch((error) => {
        console.error("Task11 - error:", error);
      });
  }, []);

  useEffect(() => {
    const query = search.toLowerCase();
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(query)
    );
    setFiltered(result);
  }, [search, users]);

  return (
    <>
      <p>Filter users by name.</p>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filtered.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
}

export default Task11;
