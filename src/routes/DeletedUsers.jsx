import { Link } from "react-router-dom";

export default function DeletedUsers({ deletedUsers, restoreUser, setDeletedUsers }) {
  return (
    <div className="container">
      <h2 className="page-title">🗑️ Recycle Bin</h2>

      {deletedUsers.length === 0 && <p className="empty-text">Recycle bin is empty.</p>}

      <div className="user-list">
        {deletedUsers.map((u) => (
          <div key={u.id} className="user-card stylish-card fade-in">
            <div className="user-info">
              <div className="avatar deleted-avatar">{u.name?.charAt(0).toUpperCase()}</div>
              <div className="details">
                <h3>{u.name}</h3>
                <p>{u.email}</p>
                <p>{u.phone}</p>
              </div>
            </div>
            <div className="actions">
              <button className="btn restore" onClick={() => restoreUser(u)}>♻️ Restore</button>
            </div>
          </div>
        ))}
      </div>

      {deletedUsers.length > 0 && (
        <div className="clear-bin-box">
          <Link to="/">
            <button
              className="btn danger"
              onClick={() => {
                if (confirm("Are you sure? This will permanently remove all deleted users.")) {
                  setDeletedUsers([]); // clear deleted users
                }
              }}
            >
              🧹 Empty Recycle Bin
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
