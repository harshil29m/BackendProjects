import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import StudentService from '../services/StudentService';
import StudentForm from '../components/StudentForm';

const AddStudent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setApiError(null);
    try {
      await StudentService.createStudent(formData);
      navigate('/', {
        state: { message: `Student "${formData.name}" was added successfully!` },
      });
    } catch (err) {
      console.error('Error creating student:', err);
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to save student. Please check input data and server connection.';
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      {/* Breadcrumb Navigation */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none">Dashboard</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">Add Student</li>
        </ol>
      </nav>

      {/* Main Card Form */}
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card custom-card p-4">
            <div className="border-bottom pb-3 mb-4 d-flex align-items-center gap-3">
              <div className="bg-primary text-white rounded-3 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-person-plus-fill fs-4"></i>
              </div>
              <div>
                <h4 className="fw-bold mb-1">Add New Student</h4>
                <p className="text-muted small mb-0">Enter student information below to create a new record.</p>
              </div>
            </div>

            <StudentForm
              onSubmit={handleSubmit}
              isEdit={false}
              loading={loading}
              apiError={apiError}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStudent;
