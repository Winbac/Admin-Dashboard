import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ListItems from "../Icons/ListItems";
import logo from "../../assets/logo/biz_logo.svg";

const Sidebar = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="drawer lg:drawer-open bg-slate-50">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content bg-slate-50 relative z-10">
        {/* Navbar */}
        <nav className="navbar w-full bg-white shadow-sm pr-8 pt-5 pb-5">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4">
              {/* Toggle button - visible on all screen sizes */}
              <label
                htmlFor="my-drawer-4"
                aria-label="open sidebar"
                className="btn btn-square btn-ghost"
                onClick={toggleSidebar}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                  className="my-1.5 inline-block size-4 text-black"
                >
                  <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                  <path d="M9 4v16"></path>
                  <path d="M14 10l2 2l-2 2"></path>
                </svg>
              </label>

              <label className="input input-bordered flex items-center gap-2 bg-gray-100">
                <svg
                  className="h-4 w-4 opacity-70 text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </svg>
                <input
                  type="search"
                  placeholder="Search"
                  className="grow text-black"
                />
              </label>
            </div>

            <div className="flex items-center gap-4">
              <div className="indicator">
                <span className="indicator-item badge bg-orange-500 border-orange-500 badge-xs"></span>
                <button className="btn btn-ghost btn-circle">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-black"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </button>
              </div>

              <div className="indicator">
                <span className="indicator-item badge bg-orange-500 border-orange-500 badge-xs"></span>
                <button className="btn btn-ghost btn-circle">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-black"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-right">
                  <div className="font-semibold text-sm text-black">
                    Linda Adora
                  </div>
                  <div className="text-xs text-gray-500">Admin</div>
                </div>
                <div className="avatar">
                  <div className="w-8 rounded-full ring ring-orange-500 ring-offset-2">
                    <img
                      src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                      alt="User"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Page content - this is where routes will render */}
        {children}
      </div>

      <div className="drawer-side z-20">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay pointer-events-none"
        ></label>
        <div
          className={`flex min-h-full flex-col items-start bg-white transition-all duration-300 ${
            isOpen ? "w-54" : "w-14"
          }`}
        >
          <ul className="menu w-full grow p-0">
            <div className="flex justify-center items-center py-6">
              {isOpen ? (
                <img
                  src={logo}
                  alt="Logo"
                  className="w-32 transition-opacity duration-300"
                />
              ) : (
                <span className="text-2xl font-bold text-orange-500">B</span>
              )}
            </div>

            {ListItems.map((item) => (
              <li key={item.id} className={`my-1 ${isOpen ? "px-4" : "px-0"}`}>
                {item.divider ? (
                  isOpen && (
                    <div className="menu-title py-4 text-gray-500 text-left px-4">
                      {item.divider}
                    </div>
                  )
                ) : (
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 py-3 rounded-lg transition-colors duration-200 w-full ${
                      isOpen ? "px-4 justify-start" : "justify-center"
                    } ${
                      location.pathname === item.path
                        ? "bg-orange-500 text-white"
                        : "text-orange-500 hover:bg-orange-500 hover:text-white"
                    }`}
                  >
                    <item.icon className="size-5 flex-shrink-0" />
                    {isOpen && <span>{item.name}</span>}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
