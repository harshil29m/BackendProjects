import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8080/students';

// Axios Instance
const apiClient = axios.create({
  baseURL: REST_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Service class for Student API calls
 */
class StudentService {
  /**
   * Fetch paginated and sorted students
   * GET /students/?page=0&size=5&sortby=name&sorttype=asc
   */
  getAllStudents(page = 0, size = 5, sortby = 'name', sorttype = 'asc') {
    return apiClient.get('/', {
      params: {
        page,
        size,
        sortby,
        sorttype,
      },
    });
  }

  /**
   * Fetch student details by ID
   * GET /students/{id}
   */
  getStudentById(id) {
    return apiClient.get(`/${id}`);
  }

  /**
   * Create a new student
   * POST /students/
   */
  createStudent(studentData) {
    return apiClient.post('/', studentData);
  }

  /**
   * Update an existing student
   * PUT /students/{id}
   */
  updateStudent(id, studentData) {
    return apiClient.put(`/${id}`, studentData);
  }

  /**
   * Delete student by ID
   * DELETE /students/{id}
   */
  deleteStudent(id) {
    return apiClient.delete(`/${id}`);
  }
}

export default new StudentService();
