import React from 'react';
import { Link } from 'react-router-dom';

const StudentTable = ({ students, loading, sortBy, sortType, onSort, onDeleteClick }) => {
  // Helper to render sort arrows
  const renderSortIcon = (column) => {
    if (sortBy !== column) {
      return <i className="bi bi-arrow-down-up text-muted ms-1 small"></i>;
    }
    return sortType === 'asc' ? (
      <i className="bi bi-sort-alpha-down text-primary ms-1 fw-bold"></i>
    ) : (
      <i className="bi bi-sort-alpha-down-alt text-primary ms-1 fw-bold"></i>
    );
  };

  // Helper to get initials for avatar
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  if (loading) {
    return (
      <div className="spinner-wrapper py-5">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted fw-medium mt-2">Fetching student records...</p>
      </div>
    );
  }

  if (!students || students.length === 0) {
    return (
      <div className="text-center py-5 my-3 bg-light rounded-3 border">
        <i className="bi bi-folder-x display-4 text-muted mb-3 d-block"></i>
        <h5 className="text-secondary fw-semibold">No Student Records Found</h5>
        <p className="text-muted mb-3">There are no students matching your query.</p>
        <Link to="/add" className="btn btn-sm btn-primary-gradient px-4">
          <i className="bi bi-person-plus-fill me-1"></i> Add New Student
        </Link>
      </div>
    );
  }

  return (
    <div className="table-responsive rounded-3 border bg-white shadow-sm">
      <table className="table custom-table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col" className="sortable-header" onClick={() => onSort('id')}>
              ID {renderSortIcon('id')}
            </th>
            <th scope="col" className="sortable-header" onClick={() => onSort('name')}>
              Student {renderSortIcon('name')}
            </th>
            <th scope="col" className="sortable-header" onClick={() => onSort('email')}>
              Email {renderSortIcon('email')}
            </th>
            <th scope="col" className="sortable-header" onClick={() => onSort('phone')}>
              Phone {renderSortIcon('phone')}
            </th>
            <th scope="col" className="sortable-header" onClick={() => onSort('course')}>
              Course {renderSortIcon('course')}
            </th>
            <th scope="col" className="sortable-header" onClick={() => onSort('age')}>
              Age {renderSortIcon('age')}
            </th>
            <th scope="col" className="sortable-header" onClick={() => onSort('city')}>
              City {renderSortIcon('city')}
            </th>
            <th scope="col" className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => {
            const studentId = student.id || student.studentId;
            const courseName = student.course || student.department || 'N/A';
            const ageVal = student.age !== undefined && student.age !== null ? student.age : 'N/A';
            const cityVal = student.city || 'N/A';
            const phoneVal = student.phone || student.mobile || 'N/A';

            return (
              <tr key={studentId || Math.random()}>
                <td className="fw-semibold text-secondary">#{studentId}</td>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <div className="avatar-circle flex-shrink-0">
                      {getInitials(student.name)}
                    </div>
                    <div className="fw-bold text-dark">{student.name || 'N/A'}</div>
                  </div>
                </td>
                <td>
                  <span className="text-secondary">
                    <i className="bi bi-envelope me-1 text-muted"></i>
                    {student.email || 'N/A'}
                  </span>
                </td>
                <td>
                  <span className="text-secondary">
                    {phoneVal !== 'N/A' ? (
                      <>
                        <i className="bi bi-telephone me-1 text-muted"></i>
                        {phoneVal}
                      </>
                    ) : (
                      <span className="text-muted">N/A</span>
                    )}
                  </span>
                </td>
                <td>
                  <span className="badge bg-primary-subtle text-primary fw-semibold px-2 py-1 rounded">
                    {courseName}
                  </span>
                </td>
                <td>
                  <span className="fw-medium text-dark">{ageVal}</span>
                </td>
                <td>
                  <span className="text-secondary">
                    {cityVal !== 'N/A' ? (
                      <>
                        <i className="bi bi-geo-alt me-1 text-muted"></i>
                        {cityVal}
                      </>
                    ) : (
                      <span className="text-muted">N/A</span>
                    )}
                  </span>
                </td>
                <td className="text-end">
                  <div className="d-inline-flex gap-2">
                    <Link
                      to={`/view/${studentId}`}
                      className="btn btn-action btn-outline-info"
                      title="View Details"
                    >
                      <i className="bi bi-eye-fill"></i>
                    </Link>
                    <Link
                      to={`/edit/${studentId}`}
                      className="btn btn-action btn-outline-primary"
                      title="Edit Student"
                    >
                      <i className="bi bi-pencil-fill"></i>
                    </Link>
                    <button
                      type="button"
                      className="btn btn-action btn-outline-danger"
                      title="Delete Student"
                      onClick={() => onDeleteClick(student)}
                    >
                      <i className="bi bi-trash-fill"></i>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
