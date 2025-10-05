import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold tracking-wide">Expense Tracker</h1>

        <nav className="flex gap-6">
          <Link to="/" className="hover:text-gray-200 transition">Home</Link>
          <Link to="/" className="hover:text-gray-200 transition">Add Expenses</Link>
          <Link to="/see-expenses" className="hover:text-gray-200 transition">See Expenses</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
