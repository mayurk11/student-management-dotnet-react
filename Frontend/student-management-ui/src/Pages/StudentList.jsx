import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
// import { useNavigate } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search state
  const [search, setSearch] = useState("");

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      const response = await api.get("/students");

      setStudents(response.data);
      setError("");
    } catch (error) {
      console.error("Error fetching students:", error);
      setError("Unable to fetch students. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  // Call API when component loads
  useEffect(() => {
    fetchStudents();
  }, []);

  // To add student navigator
  const navigate = useNavigate();

  //   delete student;
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeletingId(id);

      await api.delete(`/students/${id}`);

      alert("Student deleted successfully!");

      // Refresh student list
      fetchStudents();
    } catch (error) {
      console.error("Delete Student Error:", error);

      if (error.response) {
        alert(
          typeof error.response.data === "string"
            ? error.response.data
            : "Unable to delete student.",
        );
      } else {
        alert("Unable to connect to the server.");
      }
    } finally {
      setDeletingId(null);
    }
  };

  // search by name/ email
  const filteredStudents = students.filter((student) => {
    return (
      student.fullName.toLowerCase().includes(search.trim().toLowerCase()) ||
      student.email.toLowerCase().includes(search.trim().toLowerCase())
    );
  });

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Student List</h1>

        <button
          onClick={() => navigate("/students/add")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
      </div>
      {/* Search Student */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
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
                <th className="border p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* {students.length === 0 ? ( */}
              {filteredStudents.length === 0 ? (
                <tr>
                  {/* <td colSpan="7" className="text-center p-4">
                    No students found.
                  </td> */}

                  <td colSpan="8" className="text-center p-4">
                    {search.trim()
                      ? "No matching students found."
                      : "No students found."}
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.studentId}>
                    <td className="border p-3">{student.studentId}</td>

                    <td className="border p-3">{student.fullName}</td>

                    <td className="border p-3">{student.email}</td>

                    <td className="border p-3">{student.phone}</td>

                    <td className="border p-3">{student.dateOfBirth}</td>

                    <td className="border p-3">{student.gender}</td>

                    <td className="border p-3">{student.courseId}</td>

                    <td className="border p-3">
                      <button
                        onClick={() =>
                          navigate(`/students/edit/${student.studentId}`)
                        }
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(student.studentId)}
                        disabled={deletingId === student.studentId}
                        className="bg-red-600 text-white px-3 py-1 rounded ml-2 disabled:bg-gray-400"
                      >
                        {deletingId === student.studentId
                          ? "Deleting..."
                          : "Delete"}
                      </button>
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

export default StudentList;
