import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddCourse() {
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    courseName: "",
    duration: "",
    fees: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setCourse({
      ...course,
      [name]: value,
    });
  };

  // Submit course
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const courseData = {
        ...course,
        fees: Number(course.fees),
      };

      await api.post("/courses", courseData);

      alert("Course added successfully!");

      navigate("/courses");
    } catch (error) {
      console.error("Add Course Error:", error);

      if (error.response) {
        setError(
          typeof error.response.data === "string"
            ? error.response.data
            : "Unable to add course.",
        );
      } else {
        setError("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-8 p-6 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6">Add New Course</h1>

      {error && (
        <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>
      )}

      <form onSubmit={handleSubmit}>
        {/* Course Name */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">Course Name</label>

          <input
            type="text"
            name="courseName"
            value={course.courseName}
            onChange={handleChange}
            placeholder="Enter course name"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Duration */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">Duration</label>

          <input
            type="text"
            name="duration"
            value={course.duration}
            onChange={handleChange}
            placeholder="Example: 6 Months"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Fees */}
        <div className="mb-6">
          <label className="block mb-2 font-medium">Fees (₹)</label>

          <input
            type="number"
            name="fees"
            value={course.fees}
            onChange={handleChange}
            placeholder="Enter course fees"
            min="0"
            step="0.01"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Save Course"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/courses")}
            className="bg-gray-500 text-white px-5 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddCourse;
