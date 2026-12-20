
function Dashboard() {
    return (
        <div className="max-w-6xl mx-auto mt-8 px-4">

            <h2 className="text-2xl font-bold text-gray-800">
                Dashboard
            </h2>

            <p className="text-gray-600 mt-2">
                Welcome to Student Management System.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

                <div className="bg-white p-6 rounded-lg shadow border">
                    <h3 className="text-gray-600">
                        Total Students
                    </h3>

                    <p className="text-3xl font-bold text-blue-600 mt-3">
                        0
                    </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border">
                    <h3 className="text-gray-600">
                        Total Courses
                    </h3>

                    <p className="text-3xl font-bold text-green-600 mt-3">
                        0
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
