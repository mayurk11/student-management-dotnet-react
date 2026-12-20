
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./Pages/Dashboard";
import StudentList from "./Pages/StudentList";
import CourseList from "./Pages/CourseList";



function App() {
  return (
    <div className="min-h-screen bg-gray-100">
     
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/students" element={<StudentList />} />

        <Route path="/courses" element={<CourseList />} />
      </Routes>
    </div>
  );
}

export default App;
