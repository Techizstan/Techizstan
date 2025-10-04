import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white fixed w-full top-0 z-50 shadow-md">
      {/* The container is now wider using max-w-7xl */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          Techizstan
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <li><Link to="/" className="hover:text-indigo-400">Home</Link></li>
          <li><Link to="/about" className="hover:text-indigo-400">About</Link></li>
          <li><Link to="/projects" className="hover:text-indigo-400">Projects</Link></li>
          <li><Link to="/certifications" className="hover:text-indigo-400">Certifications</Link></li>
          <li><Link to="/blog" className="hover:text-indigo-400">Blog</Link></li>
          <li><Link to="/resume" className="hover:text-indigo-400">Resume</Link></li>
          <li><Link to="/contact" className="hover:text-indigo-400">Contact</Link></li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 py-4">
          <ul className="space-y-4">
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
            <li><Link to="/projects" onClick={() => setIsOpen(false)}>Projects</Link></li>
            <li><Link to="/certifications" onClick={() => setIsOpen(false)}>Certifications</Link></li>
            <li><Link to="/blog" onClick={() => setIsOpen(false)}>Blog</Link></li>
            <li><Link to="/resume" onClick={() => setIsOpen(false)}>Resume</Link></li>
            <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

