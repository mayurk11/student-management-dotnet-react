import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditCourse() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [course, setCourse] = useState({
        courseName: "",
        duration: "",
        fees: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Load existing course details
    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/courses/${id}`);

                setCourse({
                    courseName: response.data.courseName,
                    duration: response.data.duration,
                    fees: response.data.fees
                });
            } catch (error) {
                console.error("Error fetching course:", error);
                setError("Unable to load course details.");
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id]);

    // Update form state
    const handleChange = (e) => {
        const { name, value } = e.target;

        setCourse({
            ...course,
            [name]: value
        });
    };

    // Update course
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            await api.put(`/courses/${id}`, {
                courseName: course.courseName,
                duration: course.duration,
                fees: Number(course.fees)
            });

            alert("Course updated successfully!");
            navigate("/courses");
        } catch (error) {
            console.error("Error updating course:", error);

            setError(
                error.response?.data?.message ||
                "Unable to update course. Please check the details."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="p-6">Loading course details...</p>;
    }

    if (error && !course.courseName) {
        return (
            <div className="p-6">
                <p className="text-red-600">{error}</p>
                <button
                    onClick={() => navigate("/courses")}
                    className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
                >
                    Back to Courses
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto mt-8 max-w-xl rounded-lg bg-white p-6 shadow">
            <h2 className="mb-6 text-2xl font-bold">
                Edit Course
            </h2>

            {error && (
                <p className="mb-4 text-red-600">{error}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label className="mb-1 block font-medium">
                        Course Name
                    </label>

                    <input
                        type="text"
                        name="courseName"
                        value={course.courseName}
                        onChange={handleChange}
                        required
                        className="w-full rounded border p-2"
                    />
                </div>

                <div>
                    <label className="mb-1 block font-medium">
                        Duration
                    </label>

                    <input
                        type="text"
                        name="duration"
                        value={course.duration}
                        onChange={handleChange}
                        required
                        className="w-full rounded border p-2"
                    />
                </div>

                <div>
                    <label className="mb-1 block font-medium">
                        Fees
                    </label>

                    <input
                        type="number"
                        name="fees"
                        value={course.fees}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        required
                        className="w-full rounded border p-2"
                    />
                </div>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {saving ? "Updating..." : "Update Course"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/courses")}
                        className="rounded bg-gray-500 px-5 py-2 text-white hover:bg-gray-600"
                    >
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    );
}

export default EditCourse;