import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-6 mt-auto border-t border-gray-800">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between">
        <div className="text-sm">
          © {new Date().getFullYear()} Techizstan. All rights reserved.
        </div>

        <div className="flex items-center space-x-6 mt-4 sm:mt-0">
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            <FaGithub size={20} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            <FaLinkedin size={20} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            <FaTwitter size={20} />
          </a>
        </div>

        <div className="mt-4 sm:mt-0">
          <Link to="/admin/login" className="text-xs hover:text-white transition">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
