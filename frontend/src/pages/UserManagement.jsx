
import { useState } from 'react';
import Navbar from '../components/Navbar';

function UserManagement() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Principal',
      email: 'principal@school.com',
      phone: '0712345678',
      role: 'Principal'
    },
    {
      id: 2,
      name: 'Teacher One',
      email: 'teacher@school.com',
      phone: '0723456789',
      role: 'Teacher'
    }
  ]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
      name,
      email,
      phone,
      role
    };

    if (editingId !== null) {
      setUsers(users.map((user) =>
        user.id === editingId
          ? { ...user, ...userData }
          : user
      ));
      alert('User updated successfully!');
    } else {
      setUsers([
        ...users,
        {
          id: Date.now(),
          ...userData
        }
      ]);
      alert('User added successfully!');
    }

    resetForm();
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setRole('');
    setEditingId(null);
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setRole(user.role);
    setEditingId(user.id);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this user?'
    );

    if (confirmDelete) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid nutri-background min-vh-100 p-4">
        <div className="container">

          <div className="mb-4">
            <h2 className="fw-bold text-success">
              User Management
            </h2>
            <p className="text-secondary">
              Create and manage NutriSchool user accounts.
            </p>
          </div>

          {/* Add User Form */}
          <div className="card shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold text-success mb-3">
              {editingId !== null ? 'Edit User' : 'Create New User'}
            </h5>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Telephone Number
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter telephone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Select User Role
                  </label>
                  <select
                    className="form-select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                  >
                    <option value="">Choose User Role</option>
                    <option value="Principal">Principal</option>
                    <option value="Teacher">Teacher</option>
                    <option value="Nutrition Officer">Nutrition Officer</option>
                    <option value="Parent">Parent</option>
                    <option value="Supplier">Supplier</option>
                  </select>
                </div>

              </div>

              <div className="d-flex gap-2 mt-4">
                <button type="submit" className="btn btn-success px-4">
                  {editingId !== null ? 'Update User' : 'Add User'}
                </button>

                {editingId !== null && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* User List */}
          <div className="card shadow-sm rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
              <h5 className="fw-bold text-success mb-0">
                Registered Users
              </h5>
              <span className="badge bg-success fs-6">
                Total Users: {users.length}
              </span>
            </div>

            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-success">
                  <tr>
                    <th>#</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Telephone</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length > 0 ? (
                    users.map((user, index) => (
                      <tr key={user.id}>
                        <td>{index + 1}</td>
                        <td className="fw-semibold">{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td>
                          <span className="badge bg-success">
                            {user.role}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEdit(user)}
                            >
                              Edit
                            </button>

                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(user.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        No users registered yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-secondary small mt-3">
            Note: User accounts are currently stored only in frontend state.
            Permanent account creation will be implemented with the backend.
          </p>

        </div>
      </div>
    </>
  );
}

export default UserManagement;
