import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  // Fetch courses from backend
  const fetchCourses = async () => {
    try {
      const response = await api.get("/courses");

      setCourses(response.data);
      setError("");
    } catch (error) {
      console.error("Fetch Courses Error:", error);
      setError("Unable to fetch courses.");
    } finally {
      setLoading(false);
    }
  };

  // Delete course
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeletingId(id);

      await api.delete(`/courses/${id}`);

      alert("Course deleted successfully!");

      fetchCourses();
    } catch (error) {
      console.error("Delete Course Error:", error);

      alert(error.response?.data?.message || "Unable to delete course.");
    } finally {
      setDeletingId(null);
    }
  };

  // Execute when component loads
  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Course List</h1>

        <button
          onClick={() => navigate("/courses/add")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Course
        </button>
      </div>

      {/* Loading */}
      {loading && <p className="text-blue-600">Loading courses...</p>}

      {/* Error */}
      {error && <p className="text-red-600">{error}</p>}

      {/* Course Table */}
      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-3">Course ID</th>
                <th className="border p-3">Course Name</th>
                <th className="border p-3">Duration</th>
                <th className="border p-3">Fees</th>

                {/* NEW */}
                <th className="border p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-4">
                    No courses found.
                  </td>
                </tr>
              ) : (
                courses.map((course) => (
                  <tr key={course.courseId}>
                    <td className="border p-3">{course.courseId}</td>

                    <td className="border p-3">{course.courseName}</td>

                    <td className="border p-3">{course.duration} Months</td>

                    <td className="border p-3">₹{course.fees}</td>

                    {/* NEW: Edit Button */}
                    <td className="border p-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() =>
                          navigate(`/courses/edit/${course.courseId}`)
                        }
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(course.courseId)}
                        disabled={deletingId === course.courseId}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 disabled:opacity-50"
                      >
                        {deletingId === course.courseId
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default CourseList;
