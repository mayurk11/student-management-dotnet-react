import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    totalStudents: 0,
    totalCourses: 0,
    maleStudents: 0,
    femaleStudents: 0,
    recentStudents: []
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard data
  useEffect(() => {

    const fetchDashboard = async () => {
      try {

        const response = await api.get("/dashboard");

        setDashboard(response.data);
        setError("");

      } catch (error) {

        console.error("Dashboard Error:", error);

        setError("Unable to load dashboard.");

      } finally {

        setLoading(false);

      }
    };

    fetchDashboard();

  }, []);

  // Loading
  if (loading) {
    return (
      <div className="p-6">
        <p className="text-blue-600">
          Loading dashboard...
        </p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="p-6">
        <p className="text-red-600">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* Dashboard Heading */}
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        {/* Total Students */}
        <div className="bg-white shadow rounded-lg p-6 border-l-4 border-blue-600">

          <h2 className="text-gray-600">
            Total Students
          </h2>

          <p className="text-3xl font-bold text-blue-600 mt-2">
            {dashboard.totalStudents}
          </p>

        </div>

        {/* Total Courses */}
        <div className="bg-white shadow rounded-lg p-6 border-l-4 border-green-600">

          <h2 className="text-gray-600">
            Total Courses
          </h2>

          <p className="text-3xl font-bold text-green-600 mt-2">
            {dashboard.totalCourses}
          </p>

        </div>

        {/* Male Students */}
        <div className="bg-white shadow rounded-lg p-6 border-l-4 border-purple-600">

          <h2 className="text-gray-600">
            Male Students
          </h2>

          <p className="text-3xl font-bold text-purple-600 mt-2">
            {dashboard.maleStudents}
          </p>

        </div>

        {/* Female Students */}
        <div className="bg-white shadow rounded-lg p-6 border-l-4 border-pink-600">

          <h2 className="text-gray-600">
            Female Students
          </h2>

          <p className="text-3xl font-bold text-pink-600 mt-2">
            {dashboard.femaleStudents}
          </p>

        </div>

      </div>

      {/* Quick Actions */}
      <div className="mb-8">

        <h2 className="text-xl font-bold mb-4">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={() => navigate("/students/add")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Student
          </button>

          <button
            onClick={() => navigate("/students")}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            View Students
          </button>

          <button
            onClick={() => navigate("/courses/add")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Add Course
          </button>

          <button
            onClick={() => navigate("/courses")}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            View Courses
          </button>

        </div>
      </div>

      {/* Recent Students */}
      <div className="bg-white shadow rounded-lg p-6">

        <h2 className="text-xl font-bold mb-4">
          Recently Added Students
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full border border-gray-300">

            <thead className="bg-gray-200">
              <tr>
                <th className="border p-3">ID</th>
                <th className="border p-3">Name</th>
                <th className="border p-3">Email</th>
                <th className="border p-3">Gender</th>
                <th className="border p-3">Course</th>
              </tr>
            </thead>

            <tbody>

              {dashboard.recentStudents.length === 0 ? (

                <tr>
                  <td
                    colSpan="5"
                    className="text-center p-4"
                  >
                    No students found.
                  </td>
                </tr>

              ) : (

                dashboard.recentStudents.map((student) => (

                  <tr key={student.studentId}>

                    <td className="border p-3">
                      {student.studentId}
                    </td>

                    <td className="border p-3">
                      {student.fullName}
                    </td>

                    <td className="border p-3">
                      {student.email}
                    </td>

                    <td className="border p-3">
                      {student.gender}
                    </td>

                    <td className="border p-3">
                      {student.courseName}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;











// function Dashboard() {
//     return (
//         <div className="max-w-6xl mx-auto mt-8 px-4">

//             <h2 className="text-2xl font-bold text-gray-800">
//                 Dashboard
//             </h2>

//             <p className="text-gray-600 mt-2">
//                 Welcome to Student Management System.
//             </p>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

//                 <div className="bg-white p-6 rounded-lg shadow border">
//                     <h3 className="text-gray-600">
//                         Total Students
//                     </h3>

//                     <p className="text-3xl font-bold text-blue-600 mt-3">
//                         0
//                     </p>
//                 </div>

//                 <div className="bg-white p-6 rounded-lg shadow border">
//                     <h3 className="text-gray-600">
//                         Total Courses
//                     </h3>

//                     <p className="text-3xl font-bold text-green-600 mt-3">
//                         0
//                     </p>
//                 </div>

//             </div>

//         </div>
//     );
// }

// export default Dashboard;
