import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import StudentService from '../services/StudentService';
import StudentTable from '../components/StudentTable';
import Pagination from '../components/Pagination';

const Home = () => {
  const location = useLocation();

  // Data states
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Pagination & Sorting states
  const [page, setPage] = useState(0); // 0-indexed
  const [size, setSize] = useState(5);
  const [sortBy, setSortBy] = useState('name');
  const [sortType, setSortType] = useState('asc');
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  // Search state
  const [searchTerm, setSearchTerm] = useState('');

  // Delete modal state
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Check for navigation flash state (e.g. redirected after add/edit)
  useEffect(() => {
    if (location.state && location.state.message) {
      setSuccessMessage(location.state.message);
      // Clear location state window
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Fetch students function
  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await StudentService.getAllStudents(page, size, sortBy, sortType);
      const data = response.data;

      // Handle standard Spring Boot Page<Student> response structure
      if (data && Array.isArray(data.content)) {
        setStudents(data.content);
        setTotalPages(data.totalPages || 1);
        setTotalElements(data.totalElements || data.content.length);
      } else if (Array.isArray(data)) {
        // Fallback if backend returns a direct array
        setStudents(data);
        setTotalPages(Math.ceil(data.length / size) || 1);
        setTotalElements(data.length);
      } else {
        setStudents([]);
        setTotalPages(0);
        setTotalElements(0);
      }
    } catch (err) {
      console.error('Error fetching students:', err);
      const apiErrMsg = err.response?.data?.message || err.message || 'Failed to connect to backend REST API (http://localhost:8080/students)';
      setError(apiErrMsg);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }, [page, size, sortBy, sortType]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Handle Sort column click
  const handleSort = (column) => {
    if (sortBy === column) {
      setSortType((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortType('asc');
    }
    setPage(0); // Reset to first page on sort change
  };

  // Filter students on client-side search input
  const filteredStudents = students.filter((student) => {
    if (!searchTerm.trim()) return true;
    const query = searchTerm.toLowerCase().trim();
    const name = (student.name || '').toLowerCase();
    const email = (student.email || '').toLowerCase();
    const course = (student.course || student.department || '').toLowerCase();
    const city = (student.city || '').toLowerCase();
    const phone = (student.phone || '').toLowerCase();
    const age = student.age !== undefined && student.age !== null ? String(student.age) : '';

    return (
      name.includes(query) ||
      email.includes(query) ||
      course.includes(query) ||
      city.includes(query) ||
      phone.includes(query) ||
      age.includes(query)
    );
  });

  // Handle Delete Confirmation Modal open
  const handleOpenDeleteModal = (student) => {
    setStudentToDelete(student);
  };

  // Perform Delete operation
  const confirmDelete = async () => {
    if (!studentToDelete) return;
    const studentId = studentToDelete.id || studentToDelete.studentId;
    const studentName = studentToDelete.name || `${studentToDelete.firstName || ''} ${studentToDelete.lastName || ''}`.trim() || `ID #${studentId}`;

    setDeleting(true);
    try {
      await StudentService.deleteStudent(studentId);
      setSuccessMessage(`Student "${studentName}" deleted successfully.`);
      setStudentToDelete(null);
      // Refresh list
      fetchStudents();
    } catch (err) {
      console.error('Error deleting student:', err);
      setError(err.response?.data?.message || 'Failed to delete student.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="container py-4">
      {/* Top Banner / Title Header */}
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">
            <i className="bi bi-people-fill text-primary me-2"></i> Student Directory
          </h2>
          <p className="text-muted small mb-0">Manage, view, and organize student records efficiently.</p>
        </div>
        <div>
          <Link to="/add" className="btn btn-primary-gradient px-4 py-2 d-inline-flex align-items-center gap-2">
            <i className="bi bi-person-plus-fill fs-5"></i>
            <span>Add New Student</span>
          </Link>
        </div>
      </div>

      {/* Success Alert */}
      {successMessage && (
        <div className="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
          <i className="bi bi-check-circle-fill me-2"></i>
          {successMessage}
          <button
            type="button"
            className="btn-close"
            onClick={() => setSuccessMessage(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      {/* Error Alert */}
      {error && (
        <div className="alert alert-danger alert-dismissible fade show shadow-sm" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          <strong>API Error:</strong> {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      {/* Filter / Search Card */}
      <div className="card custom-card mb-4 p-3">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6 col-lg-5">
            <div className="input-group search-input-group">
              <span className="input-group-text">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name, email, course, city, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => setSearchTerm('')}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-7 d-flex justify-content-md-end gap-2">
            <button
              className="btn btn-outline-secondary d-flex align-items-center gap-1"
              onClick={() => fetchStudents()}
              title="Refresh Data"
            >
              <i className="bi bi-arrow-clockwise"></i>
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Student Table */}
      <StudentTable
        students={filteredStudents}
        loading={loading}
        sortBy={sortBy}
        sortType={sortType}
        onSort={handleSort}
        onDeleteClick={handleOpenDeleteModal}
      />

      {/* Pagination Controls */}
      {!loading && totalElements > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          pageSize={size}
          totalElements={totalElements}
          onPageChange={(newPage) => setPage(newPage)}
          onPageSizeChange={(newSize) => {
            setSize(newSize);
            setPage(0);
          }}
        />
      )}

      {/* Delete Confirmation Modal Backdrop */}
      {studentToDelete && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          role="dialog"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content shadow-lg border-0">
              <div className="modal-header bg-danger text-white">
                <h5 className="modal-title d-flex align-items-center gap-2">
                  <i className="bi bi-exclamation-octagon-fill"></i> Confirm Deletion
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setStudentToDelete(null)}
                  disabled={deleting}
                ></button>
              </div>
              <div className="modal-body p-4">
                <p className="mb-2">Are you sure you want to delete the student record for:</p>
                <div className="p-3 bg-light rounded border">
                  <strong>
                    {studentToDelete.name || `${studentToDelete.firstName || ''} ${studentToDelete.lastName || ''}`}
                  </strong>
                  <div className="small text-muted">{studentToDelete.email}</div>
                  <div className="small text-muted">ID: #{studentToDelete.id || studentToDelete.studentId}</div>
                </div>
                <p className="text-danger small mt-3 mb-0">
                  <i className="bi bi-info-circle me-1"></i> This action cannot be undone.
                </p>
              </div>
              <div className="modal-footer bg-light">
                <button
                  type="button"
                  className="btn btn-secondary px-3"
                  onClick={() => setStudentToDelete(null)}
                  disabled={deleting}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger px-4 d-flex align-items-center gap-2"
                  onClick={confirmDelete}
                  disabled={deleting}
                >
                  {deleting ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <i className="bi bi-trash-fill"></i>
                      <span>Delete Student</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
