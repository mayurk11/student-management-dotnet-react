
function CourseList() {
    return (
        <div className="max-w-6xl mx-auto mt-8 px-4">

            <div className="flex justify-between items-center">

                <h2 className="text-2xl font-bold text-gray-800">
                    Course List
                </h2>

                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Add Course
                </button>

            </div>

            <p className="text-gray-600 mt-4">
                Course records will appear here.
            </p>

        </div>
    );
}

export default CourseList;
