import React from "react";
import { useNavigate } from "react-router-dom";

const StudentsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-black">Students</h1>

        {/* Add Student Button */}
        <button
          onClick={() => navigate("/students/create")}
          className="btn bg-orange-500 text-white hover:bg-orange-600 p-5"
        >
          Add Student
        </button>
      </div>

      {/* Future: Student Table */}
      <div className="p-4 border rounded-lg bg-white text-gray-500">
        No students added yet...
      </div>
    </div>
  );
};

export default StudentsPage;
