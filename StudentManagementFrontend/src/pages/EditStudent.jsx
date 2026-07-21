import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import StudentService from '../services/StudentService';
import StudentForm from '../components/StudentForm';

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      setFetchLoading(true);
      setApiError(null);
      try {
        const response = await StudentService.getStudentById(id);
        setInitialValues(response.data);
      } catch (err) {
        console.error('Error fetching student details:', err);
        const msg = err.response?.data?.message || 'Failed to load student details.';
        setApiError(msg);
      } finally {
        setFetchLoading(false);
      }
    };

    if (id) {
      fetchStudent();
    }
  }, [id]);

  const handleSubmit = async (formData) => {
    setSaveLoading(true);
    setApiError(null);
    try {
      await StudentService.updateStudent(id, formData);
      navigate('/', {
        state: { message: `Student "${formData.name}" was updated successfully!` },
      });
    } catch (err) {
      console.error('Error updating student:', err);
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to update student details.';
      setApiError(msg);
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="container py-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none">Dashboard</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">Edit Student #{id}</li>
        </ol>
      </nav>

      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card custom-card p-4">
            <div className="border-bottom pb-3 mb-4 d-flex align-items-center gap-3">
              <div className="bg-primary text-white rounded-3 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-pencil-square fs-4"></i>
              </div>
              <div>
                <h4 className="fw-bold mb-1">Edit Student #{id}</h4>
                <p className="text-muted small mb-0">Update student profile and academic details below.</p>
              </div>
            </div>

            {fetchLoading ? (
              <div className="spinner-wrapper py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-muted mt-2">Loading student information...</p>
              </div>
            ) : (
              <StudentForm
                initialValues={initialValues}
                onSubmit={handleSubmit}
                isEdit={true}
                loading={saveLoading}
                apiError={apiError}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditStudent;
