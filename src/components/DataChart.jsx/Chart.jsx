import React from "react";
import StudentsChart from "./StudentsChart";
import AttendanceChart from "./BarChart";

const Chart = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
      <StudentsChart />
      <AttendanceChart />
    </div>
  );
};

export default Chart;
