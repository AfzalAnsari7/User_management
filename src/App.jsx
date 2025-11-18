import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import UserDetail from "./routes/UserDetail";
import DeletedUsers from "./routes/DeletedUsers";
import NavBar from "./components/NavBar";
import { useState } from "react";

export default function App() {
  const [deletedUsers, setDeletedUsers] = useState([]);

  // Restore user from recycle bin
  const restoreUser = (user) => {
    setDeletedUsers((prev) => prev.filter((u) => u.id !== user.id));
  };

  return (
    <BrowserRouter>
      <NavBar deletedUsers={deletedUsers} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              setDeletedUsers={setDeletedUsers}
              restoreUser={restoreUser}
            />
          }
        />
        <Route path="/user/:id" element={<UserDetail />} />
        <Route
          path="/deleted-users"
          element={
            <DeletedUsers
              deletedUsers={deletedUsers}
              restoreUser={restoreUser}
              setDeletedUsers={setDeletedUsers}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
