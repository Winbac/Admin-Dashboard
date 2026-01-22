import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const StudentsChart = () => {
  const data = [
    { name: "Boys", value: 45414, percentage: 47 },
    { name: "Girls", value: 40270, percentage: 53 },
  ];

  const COLORS = ["#93C5FD", "#FDE047"];

  return (
    <div className="card bg-white shadow-md">
      <div className="card-body">
        <div className="flex justify-between items-center mb-4">
          <h2 className="card-title text-gray-900 text-lg">Students</h2>
          <button className="btn btn-ghost btn-sm">•••</button>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="flex justify-around mt-4">
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center mb-1">
              <div className="w-3 h-3 rounded-full bg-blue-300"></div>
              <span className="text-xs text-gray-500">Boys (47%)</span>
            </div>
            <p className="text-2xl font-bold">45,414</p>
          </div>
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center mb-1">
              <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
              <span className="text-xs text-gray-500">Girls (53%)</span>
            </div>
            <p className="text-2xl font-bold">40,270</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentsChart;
