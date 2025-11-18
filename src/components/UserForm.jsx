import { useEffect, useState, startTransition } from "react";

export default function UserForm({ onSubmit, editingUser, setEditingUser }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (editingUser) {
      // React recommended: wrap setState inside startTransition
      startTransition(() => {
        setForm(editingUser);
      });
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: "", email: "", phone: "" });
    setEditingUser(null); // Reset edit mode
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>{editingUser ? "Edit User" : "Add User"}</h3>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        required
      />

      <button className="btn submit" type="submit">
        {editingUser ? "Update" : "Create"}
      </button>

      {editingUser && (
        <button
          className="btn cancel"
          type="button"
          onClick={() => setEditingUser(null)}
        >
          Cancel
        </button>
      )}
    </form>
  );
}
