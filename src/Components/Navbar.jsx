
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navStyle = ({ isActive }) =>
    `text-lg font-medium transition-all duration-300 hover:text-yellow-300 ${
      isActive ? 'text-yellow-300 border-b-2 border-yellow-300' : 'text-white'
    }`;

  return (
    <nav className="flex py-4 px-8 items-center bg-cyan-700 justify-between shadow-lg">
      <h2 className="text-2xl font-bold text-white">
        AnujA2Z
      </h2>

      <div className="flex gap-10">
        <NavLink className={navStyle} to="/">Home</NavLink>
        <NavLink className={navStyle} to="/about">About</NavLink>
        <NavLink className={navStyle} to="/courses">Courses</NavLink>
        <NavLink className={navStyle} to="/product">Product</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
