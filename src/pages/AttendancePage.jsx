import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

const AttendancePage = () => {
  const [range, setRange] = useState("Weekly");
  const [grade, setGrade] = useState("Grade 4");

  const data = [
    { day: "Mon", present: 85, absent: 65 },
    { day: "Tue", present: 78, absent: 58 },
    { day: "Wed", present: 95, absent: 72 },
    { day: "Thu", present: 82, absent: 90 },
    { day: "Fri", present: 88, absent: 70 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Attendance</h2>

        <div className="flex gap-2">
          {/* Range Toggle */}
          <button
            onClick={() => setRange("Weekly")}
            className={`px-3 py-1.5 rounded-md text-sm ${
              range === "Weekly"
                ? "bg-gray-900 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Weekly
          </button>

          <button
            onClick={() => setRange("Monthly")}
            className={`px-3 py-1.5 rounded-md text-sm ${
              range === "Monthly"
                ? "bg-gray-900 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Monthly
          </button>

          {/* Grade Dropdown */}
          <div className="dropdown">
            <label
              tabIndex={0}
              className="px-3 py-1.5 bg-gray-900 text-white rounded-md flex items-center gap-1 text-sm cursor-pointer"
            >
              {grade}
              <svg
                width="14"
                height="14"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                viewBox="0 0 24 24"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu p-2 bg-white shadow rounded-md w-28 text-sm"
            >
              <li onClick={() => setGrade("Grade 3")}>
                <a>Grade 3</a>
              </li>
              <li onClick={() => setGrade("Grade 4")}>
                <a>Grade 4</a>
              </li>
              <li onClick={() => setGrade("Grade 5")}>
                <a>Grade 5</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <span className="text-sm">Total Present</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-300"></div>
          <span className="text-sm">Total Absent</span>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-lg shadow p-4">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} barGap={7}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" />
            <YAxis />
            <Legend />
            <Bar dataKey="present" fill="#FBBF24" radius={[6, 6, 0, 0]} />
            <Bar dataKey="absent" fill="#93C5FD" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AttendancePage;
