import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/layouts/Sidebar";
import HomePage from "./pages/HomePage";
import TeachersPage from "./pages/TeachersPage";
import AttendancePage from "./pages/AttendancePage";
import StudentsPage from "./pages/StudentsPage";
import CreateStudent from "./pages/CreateStudent"; // <-- important import

const App = () => {
  return (
    <Sidebar>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/students/create" element={<CreateStudent />} />
        <Route path="/attendance" element={<AttendancePage />} />
      </Routes>
    </Sidebar>
  );
};

export default App;
