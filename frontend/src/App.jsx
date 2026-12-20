
import { useEffect, useState } from "react";

import Login from "./Login";
import Register from "./Register";
import Sidebar from "./components/Sidebar";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";

import { logoutUser } from "./services/authService";

import "./App.css";

function App() {

    // Logged-in user
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem("token");
        const savedUser = localStorage.getItem("user");

        if (token && savedUser) {
            try {
                return JSON.parse(savedUser);
            } catch {
                return null;
            }
        }

        return null;
    });

    // Page navigation
    const [page, setPage] = useState("login");
    const [activePage, setActivePage] = useState("dashboard");

    // Student data
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Search
    const [search, setSearch] = useState("");

    // Student form
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        age: "",
        course: ""
    });

    const [editId, setEditId] = useState(null);

    // Login
    const handleLogin = (userData) => {
        setUser(userData);
        setActivePage("dashboard");
    };

    // Logout
    const handleLogout = () => {
        logoutUser();

        setUser(null);
        setStudents([]);
        setActivePage("dashboard");
        setPage("login");
        resetForm();
    };

    // Get all students
    const fetchStudents = async () => {
        setLoading(true);
        setError("");

        try {
            const data = await getStudents();

            setStudents(
                Array.isArray(data)
                    ? data
                    : data.students || data.data || []
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load students."
            );

            if (err.response?.status === 401) {
                handleLogout();
            }

        } finally {
            setLoading(false);
        }
    };

    // Load students after login
    useEffect(() => {
        if (user && localStorage.getItem("token")) {
            fetchStudents();
        }
    }, [user]);

    // Handle form input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Reset form
    const resetForm = () => {
        setEditId(null);

        setFormData({
            name: "",
            email: "",
            phone: "",
            age: "",
            course: ""
        });
    };

    // Add or update student
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const studentData = {
                ...formData,
                age: Number(formData.age)
            };

            if (editId) {
                await updateStudent(editId, studentData);
                alert("Student updated successfully!");
            } else {
                await addStudent(studentData);
                alert("Student added successfully!");
            }

            resetForm();
            await fetchStudents();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save student."
            );
        }
    };

    // Edit student
    const handleEdit = (student) => {
        setEditId(student._id);

        setFormData({
            name: student.name || "",
            email: student.email || "",
            phone: student.phone || "",
            age: student.age ?? "",
            course: student.course || ""
        });

        setActivePage("students");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete student
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        try {
            await deleteStudent(id);
            alert("Student deleted successfully!");
            await fetchStudents();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete student."
            );
        }
    };

    // Search filter
    const filteredStudents = students.filter((student) => {
        const searchValue = search.toLowerCase();

        return (
            student.name?.toLowerCase().includes(searchValue) ||
            student.email?.toLowerCase().includes(searchValue) ||
            student.course?.toLowerCase().includes(searchValue) ||
            student.phone?.toLowerCase().includes(searchValue)
        );
    });

    // Register page
    if (!user && page === "register") {
        return (
            <Register
                onShowLogin={() => setPage("login")}
            />
        );
    }

    // Login page
    if (!user) {
        return (
            <Login
                onLogin={handleLogin}
                onShowRegister={() => setPage("register")}
            />
        );
    }

    // Dashboard
    return (
        <div className="dashboard-layout">

            {/* Sidebar */}
            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
                onLogout={handleLogout}
            />

            {/* Main content */}
            <div className="dashboard-content">

                {/* Header */}
                <header className="dashboard-header">
                    <div>
                        <h1>
                            {activePage === "dashboard"
                                ? "Dashboard"
                                : activePage === "students"
                                ? "Student Management"
                                : activePage === "courses"
                                ? "Courses"
                                : "Reports"}
                        </h1>

                        <p>Welcome, {user.name}!</p>
                    </div>

                    <div className="profile-info">
                        {user.name}
                    </div>
                </header>

                {/* Dashboard page */}
                {activePage === "dashboard" && (
                    <>
                        <div className="summary-cards">

                            <div className="summary-card">
                                <h3>Total Students</h3>
                                <h2>{students.length}</h2>
                            </div>

                            <div className="summary-card">
                                <h3>Total Courses</h3>
                                <h2>
                                    {
                                        new Set(
                                            students.map(
                                                student => student.course
                                            )
                                        ).size
                                    }
                                </h2>
                            </div>

                            <div className="summary-card">
                                <h3>Registered Users</h3>
                                <h2>1</h2>
                            </div>

                        </div>

                        <section className="dashboard-welcome">
                            <h2>
                                Welcome to Student Management System
                            </h2>

                            <p>
                                Manage student records, courses and
                                student information from one place.
                            </p>

                            <button
                                onClick={() =>
                                    setActivePage("students")
                                }
                            >
                                Manage Students
                            </button>
                        </section>

                        <section className="table-section">
                            <h2>Recent Student Records</h2>

                            {loading ? (
                                <p>Loading students...</p>
                            ) : students.length === 0 ? (
                                <p>No student records found.</p>
                            ) : (
                                <div className="table-container">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Course</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {students.slice(0, 5).map(
                                                student => (
                                                    <tr key={student._id}>
                                                        <td>{student.name}</td>
                                                        <td>{student.email}</td>
                                                        <td>{student.course}</td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </section>
                    </>
                )}

                {/* Students page */}
                {activePage === "students" && (
                    <>
                        {error && (
                            <p className="error-message">{error}</p>
                        )}

                        {/* Add student form */}
                        <section className="form-section">

                            <h2>
                                {editId
                                    ? "Update Student"
                                    : "Add New Student"}
                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="form-group">
                                    <label>Student Name</label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter student name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email</label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter email"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone</label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Age</label>

                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        placeholder="Enter age"
                                        min="1"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Course</label>

                                    <input
                                        type="text"
                                        name="course"
                                        value={formData.course}
                                        onChange={handleChange}
                                        placeholder="Enter course"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="submit-btn"
                                >
                                    {editId
                                        ? "Update Student"
                                        : "Add Student"}
                                </button>

                                {editId && (
                                    <button
                                        type="button"
                                        className="cancel-btn"
                                        onClick={resetForm}
                                    >
                                        Cancel
                                    </button>
                                )}

                            </form>
                        </section>

                        {/* Student records */}
                        <section className="table-section">

                            <h2>Student Records</h2>

                            <input
                                type="search"
                                className="student-search"
                                placeholder="Search by name, email, course or phone..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                            {loading ? (
                                <p>Loading students...</p>
                            ) : filteredStudents.length === 0 ? (
                                <p>No matching student records found.</p>
                            ) : (
                                <div className="table-container">

                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Phone</th>
                                                <th>Age</th>
                                                <th>Course</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {filteredStudents.map(
                                                student => (
                                                    <tr key={student._id}>
                                                        <td>{student.name}</td>
                                                        <td>{student.email}</td>
                                                        <td>{student.phone}</td>
                                                        <td>{student.age}</td>
                                                        <td>{student.course}</td>

                                                        <td>
                                                            <button
                                                                className="edit-btn"
                                                                onClick={() =>
                                                                    handleEdit(student)
                                                                }
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                className="delete-btn"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        student._id
                                                                    )
                                                                }
                                                            >
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>

                                </div>
                            )}

                        </section>
                    </>
                )}

                {/* Courses page */}
                {activePage === "courses" && (
                    <section className="dashboard-welcome">
                        <h2>Courses</h2>
                        <p>
                            Course management will be developed in
                            the next step.
                        </p>
                    </section>
                )}

                {/* Reports page */}
                {activePage === "reports" && (
                    <section className="dashboard-welcome">
                        <h2>Reports</h2>
                        <p>
                            Student reports will be developed in
                            the next step.
                        </p>
                    </section>
                )}

            </div>
        </div>
    );
}

export default App;
