import { useEffect, useState } from "react";
import api from "../api";
import UserForm from "../components/UserForm";
import Spinner from "../components/Spinner";
import UserList from "../components/UserList";

export default function Home({ setDeletedUsers, restoreUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  // Load users from API
  useEffect(() => {
    api.get("/").then((res) => {
      setUsers(res.data);
      setLoading(false);
    }).catch(() => alert("Failed to load users"));
  }, []);

  // DELETE user
  const deleteUser = (user) => {
    api.delete(`/${user.id}`).then(() => {
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setDeletedUsers((prev) => [...prev, user]); // add to recycle bin
    });
  };

  // CREATE user
  const createUser = (data) => {
    api.post("/", data).then((res) => {
      setUsers((prev) => [res.data, ...prev]);
    });
  };

  // UPDATE user
  const updateUser = (data) => {
    api.put(`/${data.id}`, data).then((res) => {
      setUsers((prev) =>
        prev.map((u) => (u.id === data.id ? res.data : u))
      );
      setEditingUser(null);
    });
  };

  if (loading) return <Spinner />;

  return (
    <div className="container">
      <h2>User Management</h2>

      <UserForm
        onSubmit={editingUser ? updateUser : createUser}
        editingUser={editingUser}
        setEditingUser={setEditingUser}
      />

      <UserList
        users={users}
        deleteUser={deleteUser}
        setEditingUser={setEditingUser}
        restoreUser={restoreUser} // Optional for Undo toast
      />
    </div>
  );
}
