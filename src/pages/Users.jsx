import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";

import Table from "../components/Table/Table";
import Loader from "../components/Loader/Loader";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data.users);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const filteredUsers = users
    .filter(user =>
      `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const nameA = a.firstName.toLowerCase();
      const nameB = b.firstName.toLowerCase();
      return sortAsc
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });

  const columns = [
    { key: "id", title: "ID" },
    { key: "firstName", title: "First Name" },
    { key: "lastName", title: "Last Name" },
    { key: "email", title: "Email" },
  ];

  if (loading) return <Loader />;
  if (error) return <p style={{ padding: 20 }}>{error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Users</h2>

      <div style={{ margin: "20px 0", display: "flex", gap: 10 }}>
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: 8,
            background: "var(--bg)",
            color: "var(--text)",
            border: "1px solid #334155",
            borderRadius: 6,
          }}
        />

        <button
          onClick={() => setSortAsc(prev => !prev)}
          style={{
            padding: "8px 12px",
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Sort {sortAsc ? "A–Z" : "Z–A"}
        </button>
      </div>

      <Table columns={columns} data={filteredUsers} />
    </div>
  );
}

export default Users;
