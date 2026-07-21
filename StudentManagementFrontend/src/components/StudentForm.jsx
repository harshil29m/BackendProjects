import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentForm = ({ initialValues, onSubmit, isEdit = false, loading = false, apiError = null }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    age: '',
    city: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData({
        name: initialValues.name || '',
        email: initialValues.email || '',
        phone: initialValues.phone || '',
        course: initialValues.course || initialValues.department || '',
        age: initialValues.age !== undefined && initialValues.age !== null ? String(initialValues.age) : '',
        city: initialValues.city || '',
      });
    }
  }, [initialValues]);

  // Handle field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name || !formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email || !formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.course || !formData.course.trim()) {
      newErrors.course = 'Course is required';
    }

    if (formData.age && (isNaN(formData.age) || parseInt(formData.age, 10) <= 0 || parseInt(formData.age, 10) > 120)) {
      newErrors.age = 'Please enter a valid age (1 - 120)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Cast age to number if present
      const payload = {
        ...formData,
        age: formData.age ? parseInt(formData.age, 10) : null,
      };
      onSubmit(payload);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {apiError && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {apiError}
        </div>
      )}

      <div className="row g-3">
        {/* Full Name */}
        <div className="col-12 col-md-6">
          <label htmlFor="name" className="form-label fw-semibold text-secondary">
            Full Name <span className="text-danger">*</span>
          </label>
          <div className="input-group">
            <span className="input-group-text bg-light">
              <i className="bi bi-person text-muted"></i>
            </span>
            <input
              type="text"
              id="name"
              name="name"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              placeholder="e.g. Harshil Patel"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
        </div>

        {/* Email Address */}
        <div className="col-12 col-md-6">
          <label htmlFor="email" className="form-label fw-semibold text-secondary">
            Email Address <span className="text-danger">*</span>
          </label>
          <div className="input-group">
            <span className="input-group-text bg-light">
              <i className="bi bi-envelope text-muted"></i>
            </span>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="e.g. harshil@gmail.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
        </div>

        {/* Phone Number */}
        <div className="col-12 col-md-6">
          <label htmlFor="phone" className="form-label fw-semibold text-secondary">
            Phone Number
          </label>
          <div className="input-group">
            <span className="input-group-text bg-light">
              <i className="bi bi-telephone text-muted"></i>
            </span>
            <input
              type="text"
              id="phone"
              name="phone"
              className="form-control"
              placeholder="e.g. 1236547890"
              value={formData.phone}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        {/* Course */}
        <div className="col-12 col-md-6">
          <label htmlFor="course" className="form-label fw-semibold text-secondary">
            Course <span className="text-danger">*</span>
          </label>
          <div className="input-group">
            <span className="input-group-text bg-light">
              <i className="bi bi-book text-muted"></i>
            </span>
            <input
              type="text"
              id="course"
              name="course"
              className={`form-control ${errors.course ? 'is-invalid' : ''}`}
              placeholder="e.g. Java, Python, Web Dev"
              value={formData.course}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.course && <div className="invalid-feedback">{errors.course}</div>}
          </div>
        </div>

        {/* Age */}
        <div className="col-12 col-md-6">
          <label htmlFor="age" className="form-label fw-semibold text-secondary">
            Age
          </label>
          <div className="input-group">
            <span className="input-group-text bg-light">
              <i className="bi bi-calendar-event text-muted"></i>
            </span>
            <input
              type="number"
              min="1"
              max="120"
              id="age"
              name="age"
              className={`form-control ${errors.age ? 'is-invalid' : ''}`}
              placeholder="e.g. 20"
              value={formData.age}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.age && <div className="invalid-feedback">{errors.age}</div>}
          </div>
        </div>

        {/* City */}
        <div className="col-12 col-md-6">
          <label htmlFor="city" className="form-label fw-semibold text-secondary">
            City
          </label>
          <div className="input-group">
            <span className="input-group-text bg-light">
              <i className="bi bi-geo-alt text-muted"></i>
            </span>
            <input
              type="text"
              id="city"
              name="city"
              className="form-control"
              placeholder="e.g. Navsari, Surat, Mumbai"
              value={formData.city}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="d-flex align-items-center justify-content-end gap-2 mt-4 pt-3 border-top">
        <button
          type="button"
          className="btn btn-outline-secondary px-4"
          onClick={() => navigate('/')}
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary-gradient px-4 d-flex align-items-center gap-2"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <i className={`bi ${isEdit ? 'bi-check-lg' : 'bi-person-plus-fill'}`}></i>
              <span>{isEdit ? 'Update Student' : 'Save Student'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
