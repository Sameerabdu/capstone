import React, { useEffect, useState } from "react";
import axios from "axios";
import "./user_management.css";
import api from "../../api/api";



const AdminUserManagement = () => {
  const [mode, setMode] = useState("list");
  const [selectedUser, setSelectedUser] = useState(null);

  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password:"",
    role: "",
    status: "ACTIVE",
  });

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ name: "", email: "",password:"", role: "", status: "ACTIVE" });
  };

  // CREATE USER
  const handleCreate = async () => {
    try {
      await api.post("/admin/users", {
        userName:form.name,
        email: form.email,
        password: form.password, 
        role: form.role.toUpperCase(),
        status: form.status.toUpperCase(),
      });

      resetForm();
      setMode("list");
      fetchUsers();
    } catch (err) {
      console.error("Error creating user:", err);
    }
  };

  // UPDATE USER
  const handleUpdate = async () => {
    try {
      await api.put(`/admin/users/${selectedUser._id}`, {
         userName:form.name,
        email: form.email,
         password: form.password,
        role: form.role.toUpperCase(),
        status: form.status.toUpperCase(),
      });

      resetForm();
      setMode("list");
      fetchUsers();
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  // DELETE USER
  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  return (
    <div className="page">
      <h2>User Management</h2>

      {/* ---------------- USER LIST ---------------- */}
      {mode === "list" && (
        <>
          <button className="btn-next" onClick={() => setMode("create")}>
            + Create User
          </button>

          <div className="table-container" style={{ marginTop: 20 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.userName}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{user.status}</td>
                    <td>
                      <button
                        className="btn-small"
                        onClick={() => {
                          setSelectedUser(user);
                          setMode("view");
                        }}
                      >
                        View
                      </button>

                      <button
                        className="btn-small"
                        onClick={() => {
                          setSelectedUser(user);
                          setForm({
                            name:user.userName,    
                            email: user.email,
                            role: user.role,
                            status: user.status,
                          });
                          setMode("edit");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-small btn-danger"
                        onClick={() => handleDelete(user._id)}
                         disabled={user.role === "ADMIN"} 
                           title={user.role === "ADMIN" ? "Admins cannot be deleted" : "Delete user"}

                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ---------------- CREATE USER ---------------- */}
      {mode === "create" && (
        <div className="form">
          <h3>Create New User</h3>
           
           <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </div>    
             <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="">Select</option>
              <option value="UNDERWRITER">Underwriter</option>
              <option value="CLAIMS_ADJUSTER">Claims Adjuster</option>
              <option value="REINSURANCE_MANAGER">Reinsurance Manager</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>

          <div className="form-buttons">
            <button className="btn-back" onClick={() => setMode("list")}>
              Back
            </button>

            <button className="btn-submit" onClick={handleCreate}>
              Create User
            </button>
          </div>
        </div>
      )}

      {/* ---------------- VIEW USER ---------------- */}
      {mode === "view" && selectedUser && (
        <div className="form">
          <h3>View User</h3>

          <div className="view-box">
            <p><strong>Name:</strong> {selectedUser.userName}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Role:</strong> {selectedUser.role}</p>
            <p><strong>Status:</strong> {selectedUser.status}</p>
          </div>

          <button className="btn-back" onClick={() => setMode("list")}>
            Back
          </button>
        </div>
      )}

      {/* ---------------- EDIT USER ---------------- */}
      {mode === "edit" && (
        <div className="form">
          <h3>Edit User</h3>

          <div className="form-group">
            <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} />
          </div>

            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="UNDERWRITER">Underwriter</option>
              <option value="CLAIMS_ADJUSTER">Claims Adjuster</option>
              <option value="REINSURANCE_MANAGER">Reinsurance Manager</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>

          <div className="form-buttons">
            <button className="btn-back" onClick={() => setMode("list")}>
              Back
            </button>

            <button className="btn-submit" onClick={handleUpdate}>
              Update User
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUserManagement;
