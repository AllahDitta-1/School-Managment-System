import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useAuth } from '../../store/AuthContext'; // Import Auth

const Breadcrumbs = () => {
  const location = useLocation();
  const { user } = useAuth(); // Get user role
  
  if (!location || !location.pathname) return null;

  const pathnames = location.pathname.split('/').filter((x) => x);

  // --- DYNAMIC HOME LINK ---
  let homeLink = "/dashboard"; // Default for Admin/Teacher
  if (user?.role === "student") homeLink = "/portal/student";
  if (user?.role === "parent") homeLink = "/portal/parent";

  const formatName = (name) => {
    if (/[0-9]/.test(name)) return 'Details'; 
    return name.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <nav className="flex items-center text-sm text-slate-500 mb-5">
      {/* Dynamic Home Link based on Role */}
      <Link to={homeLink} className="hover:text-indigo-600 flex items-center transition-colors">
        <Home size={16} />
      </Link>

      {pathnames.length > 0 && pathnames.map((value, index) => {
        // Skip "portal", "student", "parent" from the breadcrumb text to keep it clean
        if (['dashboard', 'portal', 'student', 'parent'].includes(value)) return null;

        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        return (
          <div key={to} className="flex items-center">
            <ChevronRight size={16} className="mx-2 text-slate-400" />
            
            {isLast ? (
              <span className="font-semibold text-slate-800 capitalize">
                {formatName(value)}
              </span>
            ) : (
              <Link to={to} className="hover:text-indigo-600 transition-colors capitalize">
                {formatName(value)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;