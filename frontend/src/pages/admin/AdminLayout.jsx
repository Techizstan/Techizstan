import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Home, User, Briefcase, FileText, PenSquare } from 'lucide-react';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  const navLinkClasses = ({ isActive }) =>
    isActive
      ? "flex items-center gap-3 rounded-lg bg-gray-700 px-3 py-2 text-white transition-all"
      : "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-400 transition-all hover:text-white hover:bg-gray-700";

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] bg-gray-900 text-white">
      <div className="hidden border-r border-gray-700 bg-gray-800/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b border-gray-700 px-4 lg:h-[60px] lg:px-6">
            <NavLink to="/admin/dashboard" className="flex items-center gap-2 font-semibold">
              <Briefcase className="h-6 w-6" />
              <span>Admin Panel</span>
            </NavLink>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <NavLink to="/admin/dashboard" className={navLinkClasses}>
                <Home className="h-4 w-4" />
                Dashboard
              </NavLink>
              <NavLink to="/admin/about" className={navLinkClasses}>
                <User className="h-4 w-4" />
                About
              </NavLink>
              <NavLink to="/admin/portfolio" className={navLinkClasses}>
                <Briefcase className="h-4 w-4" />
                Portfolio
              </NavLink>
              <NavLink to="/admin/blog" className={navLinkClasses}>
                <PenSquare className="h-4 w-4" />
                Blog
              </NavLink>
              <NavLink to="/admin/resume" className={navLinkClasses}>
                <FileText className="h-4 w-4" />
                Resume
              </NavLink>
            </nav>
          </div>
          <div className="mt-auto p-4">
             <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-gray-400 transition-all hover:text-white hover:bg-gray-700"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
          </div>
        </div>
      </div>
      <main className="flex flex-col p-4 lg:p-6 overflow-auto">
        {/* The Outlet will render the specific admin page we are on */}
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
