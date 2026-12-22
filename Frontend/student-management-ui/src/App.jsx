import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./Pages/Dashboard";
import StudentList from "./Pages/StudentList";
import CourseList from "./Pages/CourseList";
import AddStudent from "./Pages/AddStudent";
import EditStudent from "./pages/EditStudent";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/students" element={<StudentList />} />

        <Route path="/students/add" element={<AddStudent />} />

        <Route path="/courses" element={<CourseList />} />

        <Route path="/students/edit/:id" element={<EditStudent />} />
      </Routes>
    </div>
  );
}

export default App;
