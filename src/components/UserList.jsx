import { Link } from "react-router-dom";
import { useState } from "react";

export default function UserList({ users, deleteUser, setEditingUser, restoreUser }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState(null);
  const [modalUser, setModalUser] = useState(null);

  const filteredUsers = users.filter((u) => {
    const text = search.toLowerCase();
    if (filter === "email") return u.email?.toLowerCase().includes(text);
    if (filter === "phone") return u.phone?.toLowerCase().includes(text);
    return (
      u.name?.toLowerCase().includes(text) ||
      u.email?.toLowerCase().includes(text) ||
      u.phone?.toLowerCase().includes(text)
    );
  });

  const showToast = (message, actionText, actionFn) => {
    setToast({ message, actionText, actionFn });
    setTimeout(() => setToast(null), 3500);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    showToast("✏️ Update form opened above.");
  };

  const confirmDelete = (user) => {
    setModalUser(null);
    deleteUser(user);
    showToast("🗑️ User deleted.", "Undo", () => restoreUser(user));
  };

  return (
    <div className="container">
      {toast && (
        <div className="toast">
          <span>{toast.message}</span>
          {toast.actionText && (
            <button className="toast-btn" onClick={toast.actionFn}>
              {toast.actionText}
            </button>
          )}
        </div>
      )}

      {modalUser && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Are you sure?</h3>
            <p>Delete <b>{modalUser.name}</b>?</p>
            <div className="modal-actions">
              <button className="btn delete" onClick={() => confirmDelete(modalUser)}>
                Yes, Delete
              </button>
              <button className="btn cancel" onClick={() => setModalUser(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="search-box">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="email">Email</option>
          <option value="phone">Phone</option>
        </select>
      </div>

      <div className="user-list">
        {filteredUsers.map((u) => (
          <div className="user-card stylish-card fade-in" key={u.id}>
            <div className="user-info">
              <div className="avatar">{u.name?.charAt(0).toUpperCase()}</div>
              <div className="details">
                <h3>{u.name}</h3>
                <p>{u.email}</p>
                <p>{u.phone}</p>
              </div>
            </div>
            <div className="actions">
              <button className="btn edit" onClick={() => handleEdit(u)}>Edit</button>
              <button className="btn delete" onClick={() => setModalUser(u)}>Delete</button>
              <Link to={`/user/${u.id}`} className="btn view">View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
