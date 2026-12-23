import { useState } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Ravi Kumar',
      email: 'ravi@gmail.com',
      phone: '9876543210',
      course: 'Java Full Stack'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya@gmail.com',
      phone: '9876543211',
      course: 'Python'
    },
    {
      id: 3,
      name: 'Arjun Reddy',
      email: 'arjun@gmail.com',
      phone: '9876543212',
      course: 'React JS'
    }
  ]);

  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: ''
  });

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editId) {
      setStudents(students.map((student) =>
        student.id === editId
          ? { ...student, ...formData }
          : student
      ));
    } else {
      const newStudent = {
        id: Date.now(),
        ...formData
      };

      setStudents([...students, newStudent]);
    }

    setFormData({
      name: '',
      email: '',
      phone: '',
      course: ''
    });

    setEditId(null);
    setShowForm(false);
  }

  function handleEdit(student) {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course
    });

    setEditId(student.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student.id !== id));
    }
  }

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h3 className="brand">StudentHub</h3>

        <p className="menu-heading">MENU</p>

        <a href="#dashboard" className="menu-item active">
          <span>▦</span> Dashboard
        </a>

        <a href="#students" className="menu-item">
          <span>♙</span> Students
        </a>

        <a href="#about" className="menu-item">
          <span>ⓘ</span> About
        </a>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome to Student Management System</p>
          </div>

          <div className="admin-profile">
            <div className="profile-icon">A</div>
            <span>Admin</span>
          </div>
        </header>

        {/* Summary Cards */}
        <section className="summary-cards">

          <div className="summary-card">
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <span>Registered students</span>
          </div>

          <div className="summary-card">
            <p>Total Courses</p>
            <h2>
              {new Set(students.map((student) => student.course)).size}
            </h2>
            <span>Available courses</span>
          </div>

          <div className="summary-card">
            <p>Active Students</p>
            <h2>{students.length}</h2>
            <span>Currently enrolled</span>
          </div>

        </section>

        {/* Students Section */}
        <section className="students-section" id="students">

          <div className="section-header">
            <div>
              <h3>Students List</h3>
              <p>Manage your student records</p>
            </div>

            <button
              className="add-button"
              onClick={() => {
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  course: ''
                });
                setEditId(null);
                setShowForm(!showForm);
              }}
            >
              + Add Student
            </button>
          </div>

          {/* Add / Edit Form */}
          {showForm && (
            <form className="student-form" onSubmit={handleSubmit}>
              <h4>{editId ? 'Edit Student' : 'Add New Student'}</h4>

              <div className="form-grid">
                <input
                  type="text"
                  name="name"
                  placeholder="Student Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="course"
                  placeholder="Course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="add-button">
                {editId ? 'Update Student' : 'Save Student'}
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </form>
          )}

          {/* Search */}
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, email or course..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {/* Students Table */}
          <div className="table-responsive">
            <table className="table student-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>
                      <span className="course-badge">
                        {student.course}
                      </span>
                    </td>
                    <td>
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6" className="no-data">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        <footer>
          Student Management System © 2026
        </footer>

      </main>
    </div>
  );
}

export default App;
