
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditStudent() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        fullName: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        courseId: ""
    });

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Fetch student and course details
    useEffect(() => {
        fetchStudent();
        fetchCourses();
    }, [id]);

    const fetchStudent = async () => {
        try {
            const response = await api.get(`/students/${id}`);

            const data = response.data;

            setStudent({
                fullName: data.fullName,
                email: data.email,
                phone: data.phone,
                dateOfBirth: data.dateOfBirth,
                gender: data.gender,
                courseId: String(data.courseId)
            });
        }
        catch (error) {
            console.error("Fetch Student Error:", error);
            setError("Unable to load student details.");
        }
        finally {
            setLoading(false);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await api.get("/courses");
            setCourses(response.data);
        }
        catch (error) {
            console.error("Fetch Courses Error:", error);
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

    // Update student
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");

        try {
            const studentData = {
                ...student,
                courseId: Number(student.courseId)
            };

            await api.put(`/students/${id}`, studentData);

            alert("Student updated successfully!");

            navigate("/students");
        }
        catch (error) {
            console.error("Update Student Error:", error);

            if (error.response) {
                setError(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : "Unable to update student."
                );
            }
            else {
                setError("Unable to connect to the server.");
            }
        }
        finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="p-6">Loading student details...</p>;
    }

    return (
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-white shadow rounded-lg">

            <h1 className="text-2xl font-bold mb-6">
                Edit Student
            </h1>

            {error && (
                <p className="bg-red-100 text-red-700 p-3 rounded mb-4">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="fullName"
                        value={student.fullName}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={student.email}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Phone
                    </label>

                    <input
                        type="tel"
                        name="phone"
                        value={student.phone}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    />
                </div>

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

                <div className="flex gap-3">

                    <button
                        type="submit"
                        disabled={saving}
                        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                    >
                        {saving ? "Updating..." : "Update Student"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/students")}
                        className="bg-gray-500 text-white px-5 py-2 rounded"
                    >
                        Cancel
                    </button>

                </div>

            </form>
        </div>
    );
}

export default EditStudent;
