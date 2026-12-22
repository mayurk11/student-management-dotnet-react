
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddStudent() {

    const navigate = useNavigate();

    // Store form data
    const [student, setStudent] = useState({
        fullName: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        courseId: ""
    });

    // Store courses from database
    const [courses, setCourses] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch courses when page loads
    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await api.get("/courses");
            setCourses(response.data);
        }
        catch (error) {
            console.error("Course API Error:", error);
            setError("Unable to load courses.");
        }
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setStudent({
            ...student,
            [name]: value
        });
    };

    // Submit student details
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const studentData = {
                ...student,
                courseId: Number(student.courseId)
            };

            const response = await api.post("/students", studentData);

            console.log("Student Added:", response.data);

            setSuccess("Student added successfully!");

            // Navigate to Student List
            navigate("/students");
        }
        catch (error) {
            console.error("Add Student Error:", error);

            if (error.response) {
                setError(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : "Unable to add student. Please check your details."
                );
            }
            else {
                setError("Unable to connect to the server.");
            }
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-white shadow rounded-lg">

            <h1 className="text-2xl font-bold mb-6">
                Add New Student
            </h1>

            {error && (
                <p className="bg-red-100 text-red-700 p-3 rounded mb-4">
                    {error}
                </p>
            )}

            {success && (
                <p className="bg-green-100 text-green-700 p-3 rounded mb-4">
                    {success}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                {/* Full Name */}
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="fullName"
                        value={student.fullName}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        required
                        className="w-full border p-2 rounded"
                    />
                </div>

                {/* Email */}
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={student.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        required
                        className="w-full border p-2 rounded"
                    />
                </div>

                {/* Phone */}
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Phone
                    </label>

                    <input
                        type="tel"
                        name="phone"
                        value={student.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        required
                        className="w-full border p-2 rounded"
                    />
                </div>

                {/* Date of Birth */}
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Date of Birth
                    </label>

                    <input
                        type="date"
                        name="dateOfBirth"
                        value={student.dateOfBirth}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    />
                </div>

                {/* Gender */}
                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Gender
                    </label>

                    <select
                        name="gender"
                        value={student.gender}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* Course */}
                <div className="mb-6">
                    <label className="block mb-2 font-medium">
                        Course
                    </label>

                    <select
                        name="courseId"
                        value={student.courseId}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Select Course</option>

                        {courses.map((course) => (
                            <option
                                key={course.courseId}
                                value={course.courseId}
                            >
                                {course.courseName}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">

                    <button
                        type="submit"
                        disabled={loading || courses.length === 0}
                        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                    >
                        {loading ? "Saving..." : "Save Student"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/students")}
                        className="bg-gray-500 text-white px-5 py-2 rounded hover:bg-gray-600"
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>
    );
}

export default AddStudent;
