import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import StudentService from '../services/StudentService';

const ViewStudent = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await StudentService.getStudentById(id);
        setStudent(response.data);
      } catch (err) {
        console.error('Error fetching student details:', err);
        setError(err.response?.data?.message || 'Failed to load student details from API.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchStudent();
    }
  }, [id]);

  const getInitials = (name) => {
    if (!name) return 'ST';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="container py-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none">Dashboard</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">Student Profile #{id}</li>
        </ol>
      </nav>

      {error && (
        <div className="alert alert-danger shadow-sm" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
        </div>
      )}

      {loading ? (
        <div className="spinner-wrapper py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-2">Loading profile details...</p>
        </div>
      ) : student ? (
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <div className="card custom-card overflow-hidden">
              {/* Profile Card Header */}
              <div className="bg-primary text-white p-4 p-md-5 position-relative app-navbar">
                <div className="d-flex flex-column flex-sm-row align-items-center gap-4">
                  <div
                    className="avatar-circle flex-shrink-0 shadow-lg border border-3 border-white"
                    style={{ width: '80px', height: '80px', fontSize: '2rem', backgroundColor: '#ffffff', color: '#4f46e5' }}
                  >
                    {getInitials(student.name)}
                  </div>
                  <div className="text-center text-sm-start">
                    <h3 className="fw-bold mb-1">
                      {student.name || 'N/A'}
                    </h3>
                    <p className="mb-2 opacity-75 d-flex align-items-center justify-content-center justify-content-sm-start gap-2">
                      <i className="bi bi-envelope"></i>
                      <span>{student.email || 'N/A'}</span>
                    </p>
                    <span className="badge bg-light text-primary fw-semibold px-3 py-2 rounded-pill">
                      <i className="bi bi-book me-1"></i>
                      {student.course || student.department || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Profile Details Grid */}
              <div className="card-body p-4">
                <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">
                  <i className="bi bi-person-lines-fill text-primary me-2"></i> Record Details
                </h5>

                <div className="row g-3">
                  <div className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded border">
                      <small className="text-uppercase text-muted fw-bold d-block mb-1">Student ID</small>
                      <span className="fs-6 fw-bold text-dark">#{student.id || student.studentId}</span>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded border">
                      <small className="text-uppercase text-muted fw-bold d-block mb-1">Full Name</small>
                      <span className="fs-6 fw-semibold text-dark">
                        {student.name || 'N/A'}
                      </span>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded border">
                      <small className="text-uppercase text-muted fw-bold d-block mb-1">Email Address</small>
                      <span className="fs-6 text-dark">{student.email || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded border">
                      <small className="text-uppercase text-muted fw-bold d-block mb-1">Phone Number</small>
                      <span className="fs-6 text-dark">{student.phone || student.mobile || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded border">
                      <small className="text-uppercase text-muted fw-bold d-block mb-1">Course</small>
                      <span className="fs-6 text-dark fw-semibold">{student.course || student.department || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded border">
                      <small className="text-uppercase text-muted fw-bold d-block mb-1">Age</small>
                      <span className="fs-6 text-dark fw-bold">
                        {student.age !== undefined && student.age !== null ? student.age : 'N/A'}
                      </span>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded border">
                      <small className="text-uppercase text-muted fw-bold d-block mb-1">City</small>
                      <span className="fs-6 text-dark">{student.city || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="d-flex align-items-center justify-content-between pt-4 mt-4 border-top">
                  <Link to="/" className="btn btn-outline-secondary px-4">
                    <i className="bi bi-arrow-left me-1"></i> Back to Directory
                  </Link>

                  <Link to={`/edit/${student.id || student.studentId}`} className="btn btn-primary-gradient px-4">
                    <i className="bi bi-pencil-square me-1"></i> Edit Profile
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ViewStudent;
