import React from "react";
const stats = [
  {
    title: "Students",
    value: "124,684",
    percentage: "10%",
    bg: "bg-purple-200",
    text: "text-purple-900",
    label: "text-purple-700",
    badge: "text-purple-600",
  },
  {
    title: "Teachers",
    value: "12,379",
    percentage: "8.7%",
    bg: "bg-yellow-200",
    text: "text-yellow-900",
    label: "text-yellow-700",
    badge: "text-yellow-600",
  },
  {
    title: "Staffs",
    value: "29,300",
    percentage: "2.3%",
    bg: "bg-purple-200",
    text: "text-purple-900",
    label: "text-purple-700",
    badge: "text-purple-600",
  },
  {
    title: "Awards",
    value: "95,800",
    percentage: "9.0%",
    bg: "bg-yellow-200",
    text: "text-yellow-900",
    label: "text-yellow-700",
    badge: "text-yellow-600",
  },
];
const CardData = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {stats.map((stat, index) => (
          <div key={index} className={`card ${stat.bg} shadow-md`}>
            <div className="card-body">
              <div className="flex justify-between items-start">
                <div className="badge badge-success gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    <polyline points="17 6 23 6 23 12"></polyline>
                  </svg>
                  {stat.percentage}
                </div>
                <div className={`text-xs ${stat.badge}`}>vs last month</div>
              </div>
              <h2 className={`card-title text-3xl font-bold ${stat.text}`}>
                {stat.value}
              </h2>
              <p className={stat.label}>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardData;
