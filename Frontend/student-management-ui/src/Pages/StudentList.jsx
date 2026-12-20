import { useEffect, useState } from "react";
import api from "../services/api";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      const response = await api.get("/students");

      setStudents(response.data);
      setError("");
    } catch (error) {
      console.log("API Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);
      } else if (error.request) {
        console.log("No response received from server");
      } else {
        console.log("Error Message:", error.message);
      }

      setError("Unable to fetch students.");
    } finally {
      setLoading(false);
    }
  };

  // Call API when component loads
  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Student List</h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Student
        </button>
      </div>

      {/* Loading Message */}
      {loading && <p className="text-blue-600">Loading students...</p>}

      {/* Error Message */}
      {error && <p className="text-red-600">{error}</p>}

      {/* Student Table */}
      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-3">ID</th>
                <th className="border p-3">Full Name</th>
                <th className="border p-3">Email</th>
                <th className="border p-3">Phone</th>
                <th className="border p-3">Date of Birth</th>
                <th className="border p-3">Gender</th>
                <th className="border p-3">Course ID</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center p-4">
                    No students found.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.studentId}>
                    <td className="border p-3">{student.studentId}</td>

                    <td className="border p-3">{student.fullName}</td>

                    <td className="border p-3">{student.email}</td>

                    <td className="border p-3">{student.phone}</td>

                    <td className="border p-3">{student.dateOfBirth}</td>

                    <td className="border p-3">{student.gender}</td>

                    <td className="border p-3">{student.courseId}</td>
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

export default StudentList;
