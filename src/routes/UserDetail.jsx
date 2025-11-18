import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import Spinner from "../components/Spinner";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api
      .get(`/${id}`)
      .then((res) => setUser(res.data))
      .catch(() => setUser({ error: true }));
  }, [id]);

  if (!user) return <Spinner />;

  return (
    <div className="detail-wrapper">
      <Link to="/" className="back-btn">← Back</Link>

      <div className="detail-card enhanced-detail">

        <div className="detail-avatar">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h2 className="detail-title">{user.name}</h2>

        <div className="detail-data">
          <div className="detail-row">
            <span>Email</span>
            <b>{user.email}</b>
          </div>

          <div className="detail-row">
            <span>Phone</span>
            <b>{user.phone || "—"}</b>
          </div>

          <div className="detail-row">
            <span>User ID</span>
            <b>{user.id}</b>
          </div>
        </div>

      </div>
    </div>
  );
}
