import React, { useState } from "react";
import {
  Search,
  Download,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Mail,
} from "lucide-react";

const TeachersList = () => {
  const [selectedTeachers, setSelectedTeachers] = useState([]);

  const teachers = [
    {
      id: 1,
      name: "Ms. Elizabeth Johnson",
      email: "ejohnson@sunhigh.edu",
      schoolId: "SJ-ENG-123",
      subject: "English Literature",
      classes: "9A, 10B",
      phone: "(555) 101-0101",
      address: "123 Elm St, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elizabeth",
    },
    {
      id: 2,
      name: "Mr. Carlos Garcia",
      email: "garciacarlos@high.edu",
      schoolId: "GRC-HIS-456",
      subject: "History",
      classes: "8C, 11A",
      phone: "(555) 101-0102",
      address: "456 Oak Ave, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    },
    {
      id: 3,
      name: "Ms. Angela Jackson",
      email: "ajackson@sunhigh.edu",
      schoolId: "JCK-MATH-789",
      subject: "Math",
      classes: "7A, 12 AP Calculus",
      phone: "(555) 101-0103",
      address: "789 Pine Rd, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Angela",
    },
    {
      id: 4,
      name: "Mr. Luis Rodrigo",
      email: "lrodrigo@sunhigh.edu",
      schoolId: "ROD-DRA-012",
      subject: "Drama",
      classes: "Drama Club",
      phone: "(555) 101-0104",
      address: "012 Maple Dr, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Luis",
    },
    {
      id: 5,
      name: "Ms. Susan Chen",
      email: "chen@sunhigh.edu",
      schoolId: "CHN-SCI-345",
      subject: "Science",
      classes: "8B, 9B Biology",
      phone: "(555) 101-0105",
      address: "345 Birch Ln, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Susan",
    },
    {
      id: 6,
      name: "Mr. William Blake",
      email: "blake@sunhigh.edu",
      schoolId: "THM-HIS-678",
      subject: "History",
      classes: "10A, 11 AP World History",
      phone: "(555) 101-0106",
      address: "678 Cedar Blvd, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=William",
    },
    {
      id: 7,
      name: "Ms. Emily Lee",
      email: "lee@sunhigh.edu",
      schoolId: "LEE-ENG-901",
      subject: "English",
      classes: "7B, 8A",
      phone: "(555) 101-0107",
      address: "901 Walnut St, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    },
    {
      id: 8,
      name: "Mr. Fernando Davis",
      email: "fdavis@sunhigh.edu",
      schoolId: "HER-SPA-234",
      subject: "Spanish",
      classes: "Spanish I, Spanish II",
      phone: "(555) 101-0108",
      address: "234 Spruce Way, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fernando",
    },
    {
      id: 9,
      name: "Ms. Laura Lopez",
      email: "llopez@sunhigh.edu",
      schoolId: "LOP-MATH-567",
      subject: "Math",
      classes: "7C, Pre-Algebra",
      phone: "(555) 101-0109",
      address: "567 Redwood Ct, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Laura",
    },
    {
      id: 10,
      name: "Mr. Daniel Kim",
      email: "kim@sunhigh.edu",
      schoolId: "KIM-ART-890",
      subject: "Art",
      classes: "Art I, Art II",
      phone: "(555) 101-0110",
      address: "890 Fir St, Springfield, IL",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel",
    },
  ];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedTeachers(teachers.map((t) => t.id));
    } else {
      setSelectedTeachers([]);
    }
  };

  const handleSelectTeacher = (id) => {
    if (selectedTeachers.includes(id)) {
      setSelectedTeachers(selectedTeachers.filter((tid) => tid !== id));
    } else {
      setSelectedTeachers([...selectedTeachers, id]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            All Teachers List
          </h1>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-yellow-200 flex items-center justify-center hover:bg-yellow-300">
              <Download className="w-5 h-5 text-gray-700" />
            </button>
            <button className="w-10 h-10 rounded-full bg-yellow-200 flex items-center justify-center hover:bg-yellow-300">
              <Filter className="w-5 h-5 text-gray-700" />
            </button>
            <button className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center hover:bg-yellow-500">
              <Plus className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID, Name, or Subject..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300"
                      onChange={handleSelectAll}
                      checked={selectedTeachers.length === teachers.length}
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                    Teacher Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                    School ID
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                    Subject
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                    Class(es)
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                    Phone Number
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                    Address
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {teachers.map((teacher) => (
                  <tr
                    key={teacher.id}
                    className={`hover:bg-gray-50 ${
                      selectedTeachers.includes(teacher.id) ? "bg-blue-50" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300"
                        checked={selectedTeachers.includes(teacher.id)}
                        onChange={() => handleSelectTeacher(teacher.id)}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={teacher.avatar}
                          alt={teacher.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <div className="font-medium text-gray-900">
                            {teacher.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {teacher.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {teacher.schoolId}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {teacher.subject}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {teacher.classes}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {teacher.phone}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {teacher.address}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded">
                          <Edit2 className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded">
                          <Trash2 className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded">
                          <Mail className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded">
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3, 4, "...", 17].map((page, idx) => (
                <button
                  key={idx}
                  className={`px-3 py-1 rounded ${
                    page === 1
                      ? "bg-blue-500 text-white"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded">
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-between items-center text-sm text-gray-600">
          <div className="flex gap-4">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              emailaddress@gmail.com
            </span>
            <span>+82 1234 5678</span>
          </div>
          <div className="flex gap-4">
            <span>Terms of Use</span>
            <span>Privacy Policy</span>
            <span>Copyright © Peterdraw</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeachersList;
