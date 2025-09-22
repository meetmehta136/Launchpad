import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Briefcase, Users, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const links = [
  { to: '/admin/jobs', label: 'Jobs', icon: <Briefcase size={20} /> },
  { to: '/admin/jobs/create', label: 'Post Job', icon: <Home size={20} /> },
  { to: '/admin/companies', label: 'Companies', icon: <Users size={20} /> },
  // Removed /admin/applicants as no direct route, applicants are per job
];

const Sidebar = () => {
  return (
    <nav className="bg-white shadow-lg w-64 min-h-screen fixed">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-indigo-600">Launchpad</h1>
      </div>
      <ul className="mt-6">
        {links.map(({ to, label, icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-indigo-100 hover:text-indigo-700 transition-colors duration-200 ${
                  isActive ? 'bg-indigo-100 text-indigo-700 font-semibold' : ''
                }`
              }
            >
              <motion.span
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center"
              >
                {icon}
              </motion.span>
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="absolute bottom-0 w-full p-6 border-t border-gray-200">
        <button className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-100 px-4 py-2 rounded-md transition-colors duration-200 w-full">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
