
import { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addStudent,
  updateStudent,
  deleteStudent
} from "./features/students/studentSlice";
import StudentForm from "./components/StudentForm";

import {
  Search,
  Plus,
  Users,
  GraduationCap,
  Download,
  ArrowUpDown,
  Trash2,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  BookOpen,
  Menu,
  X,
  ArrowRight,
  Eye,
  Pencil
} from "lucide-react";

import "./App.css";

function App() {
  const students = useSelector((state) => state.students.students);
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc"
  });
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const perPage = 10;
  const isFormOpen = showForm || Boolean(editingStudent);

  const filteredStudents = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    const data = students.filter((student) =>
      Object.values(student).some((value) =>
        String(value).toLowerCase().includes(keyword)
      )
    );

    data.sort((a, b) => {
      const first = a[sortConfig.key];
      const second = b[sortConfig.key];

      let result;

      if (typeof first === "number" && typeof second === "number") {
        result = first - second;
      } else {
        result = String(first).localeCompare(String(second));
      }

      return sortConfig.direction === "asc" ? result : -result;
    });

    return data;
  }, [students, search, sortConfig]);

  const totalPages = Math.ceil(filteredStudents.length / perPage);

  useEffect(() => {
    setPage(1);
  }, [search, sortConfig, students.length]);

  useEffect(() => {
    if (totalPages > 0 && page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const currentData = filteredStudents.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const handleNavigation = (tab) => {
    setActiveTab(tab);
    setMobileMenu(false);
    setSearch("");
    setPage(1);
  };

  const handleSort = (key) => {
    setSortConfig((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "asc"
          ? "desc"
          : "asc"
    }));
  };

  const handleSaveStudent = (data) => {
    if (editingStudent) {
      dispatch(updateStudent({
        ...data,
        id: editingStudent.id
      }));
    } else {
      dispatch(addStudent(data));
    }

    setShowForm(false);
    setEditingStudent(null);
    setActiveTab("Students");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      dispatch(deleteStudent(id));

      if (viewStudent?.id === id) {
        setViewStudent(null);
      }
    }
  };

  const downloadExcel = async () => {
    try {
      const XLSX = await import("xlsx");

      const exportData = filteredStudents.map((student) => ({
        ID: student.id,
        Name: student.name,
        Email: student.email,
        Age: student.age,
        Course: student.course
      }));

      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
      XLSX.writeFile(workbook, "Actify_Student_Data.xlsx");
    } catch (error) {
      console.error("Excel export failed:", error);
      alert("Unable to export Excel file. Please try again.");
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "STUDENT NAME" },
    { key: "email", label: "EMAIL ADDRESS" },
    { key: "age", label: "AGE" },
    { key: "course", label: "COURSE" }
  ];

  return (
    <div className="dashboard">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">A</div>
          <h2>Actify<span>.</span></h2>

          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X />
          </button>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <div
          className={`sidebar-link ${activeTab === "Dashboard" ? "active" : ""}`}
          onClick={() => handleNavigation("Dashboard")}
        >
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div
          className={`sidebar-link ${activeTab === "Students" ? "active" : ""}`}
          onClick={() => handleNavigation("Students")}
        >
          <BookOpen size={19} />
          Students
        </div>

        <div className="sidebar-footer">
          <div className="avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <p>Admin Account</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenu(true)}
          >
            <Menu />
          </button>

          <div>
            <h1>{activeTab}</h1>
            <p>
              {activeTab === "Dashboard"
                ? "Welcome back! Manage your student records."
                : "View, search and manage all student records."}
            </p>
          </div>

          <div className="admin-badge">
            <div className="avatar">A</div>
            <span>Admin</span>
          </div>
        </header>

        {activeTab === "Dashboard" && (
          <>
            <section className="stats">
              <div className="stat-card">
                <div className="stat-icon blue">
                  <Users size={24} />
                </div>
                <div>
                  <p>Total Students</p>
                  <h2>{students.length}</h2>
                  <span>Registered records</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon purple">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p>Available Courses</p>
                  <h2>
                    {new Set(students.map((student) => student.course)).size}
                  </h2>
                  <span>Different courses</span>
                </div>
              </div>
            </section>

            <section className="table-section">
              <div className="table-heading">
                <div>
                  <h2>Student Management</h2>
                  <p>Manage and view your student records.</p>
                </div>

                <button
                  className="add-btn"
                  onClick={() => handleNavigation("Students")}
                >
                  <BookOpen size={18} />
                  View Students
                  <ArrowRight size={17} />
                </button>
              </div>

              <div className="dashboard-welcome">
                <div className="stat-icon blue">
                  <GraduationCap size={28} />
                </div>

                <h2>Welcome to Actify Dashboard</h2>
                <p>
                  Manage student information, add new students, search
                  records and export student data from the Students section.
                </p>

                <button
                  className="add-btn"
                  onClick={() => handleNavigation("Students")}
                >
                  Go to Students
                  <ArrowRight size={17} />
                </button>
              </div>
            </section>
          </>
        )}

        {activeTab === "Students" && (
          <>
            <section className="stats">
              <div className="stat-card">
                <div className="stat-icon blue">
                  <Users size={24} />
                </div>
                <div>
                  <p>Total Students</p>
                  <h2>{students.length}</h2>
                  <span>Registered records</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon purple">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p>Filtered Results</p>
                  <h2>{filteredStudents.length}</h2>
                  <span>Matching records</span>
                </div>
              </div>
            </section>

            <section className="table-section">
              <div className="table-heading">
                <div>
                  <h2>Student Management</h2>
                  <p>View, search, sort and manage student records.</p>
                </div>

                <button
                  className="add-btn"
                  onClick={() => {
                    setEditingStudent(null);
                    setShowForm(true);
                  }}
                >
                  <Plus size={18} />
                  Add Student
                </button>
              </div>

              <div className="toolbar">
                <div className="search-box">
                  <Search size={19} />

                  <input
                    type="text"
                    placeholder="Search across all columns..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                  {search && (
                    <button
                      className="clear-search"
                      onClick={() => setSearch("")}
                    >
                      <X size={17} />
                    </button>
                  )}
                </div>

                <button
                  className="export-btn"
                  onClick={downloadExcel}
                >
                  <Download size={17} />
                  Export Excel
                </button>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      {columns.map((column) => (
                        <th key={column.key}>
                          <button
                            className="sort-button"
                            onClick={() => handleSort(column.key)}
                          >
                            {column.label}
                            <ArrowUpDown size={14} />
                            {sortConfig.key === column.key && (
                              <span>
                                {sortConfig.direction === "asc" ? "↑" : "↓"}
                              </span>
                            )}
                          </button>
                        </th>
                      ))}
                      <th>ACTION</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentData.map((student) => (
                      <tr key={student.id}>
                        <td>#{student.id}</td>

                        <td>
                          <div className="student-info">
                            <div className="student-avatar">
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            <strong>{student.name}</strong>
                          </div>
                        </td>

                        <td>{student.email}</td>
                        <td>{student.age}</td>

                        <td>
                          <span className="course-badge">
                            {student.course}
                          </span>
                        </td>

                        <td>
                          <div className="action-buttons">
                            <button
                              className="view-btn"
                              title="View student"
                              onClick={() => setViewStudent(student)}
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              className="edit-btn"
                              title="Edit student"
                              onClick={() => {
                                setShowForm(false);
                                setEditingStudent(student);
                              }}
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              className="delete-btn"
                              title="Delete student"
                              onClick={() => handleDelete(student.id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {currentData.length === 0 && (
                      <tr>
                        <td colSpan="6" className="empty-state">
                          No student records found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="pagination">
                <p>
                  Showing{" "}
                  {filteredStudents.length === 0
                    ? 0
                    : (page - 1) * perPage + 1}
                  {" - "}
                  {Math.min(page * perPage, filteredStudents.length)}
                  {" of "}
                  {filteredStudents.length} records
                </p>

                <div className="page-controls">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((previous) => previous - 1)}
                  >
                    <ChevronLeft size={17} />
                    Previous
                  </button>

                  <span className="page-number">
                    {page} / {Math.max(totalPages, 1)}
                  </span>

                  <button
                    disabled={page >= totalPages || totalPages === 0}
                    onClick={() => setPage((previous) => previous + 1)}
                  >
                    Next
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        <footer className="footer">
          © 2026 Actify Student Management System
        </footer>

        {isFormOpen && (
          <StudentForm
            key={editingStudent ? editingStudent.id : "new"}
            initialData={editingStudent}
            onClose={() => {
              setShowForm(false);
              setEditingStudent(null);
            }}
            onSubmit={handleSaveStudent}
          />
        )}

        {viewStudent && (
          <div
            className="modal-overlay"
            onClick={() => setViewStudent(null)}
          >
            <div
              className="details-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="form-header">
                <div>
                  <h2>Student Details</h2>
                  <p>Complete student information</p>
                </div>

                <button
                  className="close-btn"
                  onClick={() => setViewStudent(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="details-avatar">
                {viewStudent.name.charAt(0).toUpperCase()}
              </div>

              <h3 className="details-name">{viewStudent.name}</h3>
              <p className="details-id">Student ID: #{viewStudent.id}</p>

              <div className="details-list">
                <div>
                  <span>Email Address</span>
                  <strong>{viewStudent.email}</strong>
                </div>

                <div>
                  <span>Age</span>
                  <strong>{viewStudent.age} years</strong>
                </div>

                <div>
                  <span>Course</span>
                  <strong>{viewStudent.course}</strong>
                </div>
              </div>

              <button
                className="submit-btn details-close-btn"
                onClick={() => setViewStudent(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
