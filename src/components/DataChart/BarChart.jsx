import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";

const AttendanceChart = () => {
  const data = [
    { day: "Mon", present: 85, absent: 65 },
    { day: "Tue", present: 78, absent: 58 },
    { day: "Wed", present: 95, absent: 72 },
    { day: "Thu", present: 82, absent: 90 },
    { day: "Fri", present: 88, absent: 70 },
  ];

  return (
    <div className="card bg-white shadow-md">
      <div className="card-body p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="card-title text-gray-900 text-lg">Attendance</h2>
          <div className="flex gap-2">
            <div className="relative">
              <select className="select select-bordered bg-gray-800 text-white pr-10 pl-4 py-2 rounded-md appearance-none cursor-pointer">
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
            </div>
            <div className="relative">
              <select className="select select-bordered bg-gray-800 text-white pr-10 pl-4 py-2 rounded-md appearance-none cursor-pointer">
                <option>Grade 3</option>
                <option>Grade 4</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <span className="text-sm text-gray-700">Total Present</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-300"></div>
            <span className="text-sm text-gray-700">Total Absent</span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} barGap={5}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" />
            <YAxis />
            <Bar dataKey="present" fill="#FBBF24" radius={[8, 8, 0, 0]} />
            <Bar dataKey="absent" fill="#93C5FD" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AttendanceChart;
