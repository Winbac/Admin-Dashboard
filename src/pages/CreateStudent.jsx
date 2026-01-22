import React, { useState } from "react";

const CreateStudent = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    class: "",
    fatherName: "",
    contactNumber: "",
    email: "",
    rollNumber: "",
    feesPaid: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Student created successfully!");
  };

  const handleCancel = () => {
    setFormData({
      name: "",
      age: "",
      class: "",
      fatherName: "",
      contactNumber: "",
      email: "",
      rollNumber: "",
      feesPaid: "",
      address: "",
    });
  };

  const inputClass =
    "w-full rounded-lg border border-orange-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 p-2 outline-none transition-all bg-white text-black placeholder-gray-400";

  const selectClass =
    "w-full rounded-lg border border-orange-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 p-2 outline-none bg-white text-black";

  const textAreaClass =
    "w-full rounded-lg border border-orange-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 p-2 outline-none transition-all bg-white text-black placeholder-gray-400";

  return (
    <div className="p-6 relative z-10">
      <div className="bg-white rounded-2xl shadow-md p-6 max-w-4xl mx-auto border border-orange-200">
        <h2 className="text-2xl font-semibold text-orange-600 mb-6">
          Create Student
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="block text-gray-600 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="Student name"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-gray-600 mb-1">Age</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className={inputClass}
                placeholder="Age"
              />
            </div>

            {/* Class */}
            <div>
              <label className="block text-gray-600 mb-1">Class</label>
              <select
                name="class"
                value={formData.class}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="">Select Class</option>
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="1st">1st</option>
                <option value="2nd">2nd</option>
                <option value="3rd">3rd</option>
                <option value="4th">4th</option>
                <option value="5th">5th</option>
                <option value="6th">6th</option>
                <option value="7th">7th</option>
                <option value="8th">8th</option>
                <option value="9th">9th</option>
                <option value="10th">10th</option>
                <option value="11th">11th</option>
                <option value="12th">12th</option>
              </select>
            </div>

            {/* Father Name */}
            <div>
              <label className="block text-gray-600 mb-1">Father Name</label>
              <input
                type="text"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                className={inputClass}
                placeholder="Father name"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-gray-600 mb-1">Contact Number</label>
              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                className={inputClass}
                placeholder="Phone number"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-600 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="Email address"
              />
            </div>

            {/* Roll Number */}
            <div>
              <label className="block text-gray-600 mb-1">Roll Number</label>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                className={inputClass}
                placeholder="Roll number"
              />
            </div>

            {/* Fees Paid */}
            <div>
              <label className="block text-gray-600 mb-1">Fees Paid</label>
              <select
                name="feesPaid"
                value={formData.feesPaid}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block text-gray-600 mb-1">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={2}
                className={textAreaClass}
                placeholder="Enter address"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end mt-6 gap-2">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 rounded-lg border border-orange-300 text-orange-600 hover:bg-orange-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition"
            >
              Save Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateStudent;
