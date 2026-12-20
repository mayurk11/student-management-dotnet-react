
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-blue-600 text-white px-8 py-4">

            <div className="max-w-6xl mx-auto flex justify-between items-center">

                {/* Application Name */}
                <h1 className="text-xl font-bold">
                    Student Management System
                </h1>

                {/* Navigation Links */}
                <div className="flex gap-6">

                    <Link to="/" className="hover:text-blue-200">
                        Dashboard
                    </Link>

                    <Link to="/students" className="hover:text-blue-200">
                        Students
                    </Link>

                    <Link to="/courses" className="hover:text-blue-200">
                        Courses
                    </Link>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;
