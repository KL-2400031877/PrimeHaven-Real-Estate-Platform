import { Link } from "react-router-dom";
import { Building2, User } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Building2 className="text-blue-600" size={32} />

          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              PrimeHaven
            </h1>

            <p className="text-xs text-gray-500">
              Smart Real Estate
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex gap-8 items-center">

          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            to="/properties"
            className="text-gray-700 hover:text-blue-600"
          >
            Properties
          </Link>

          <Link
            to="/dashboard"
            className="text-gray-700 hover:text-blue-600"
          >
            Dashboard
          </Link>

        </div>

        {/* Login */}
        <Link
          to="/login"
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          <User size={18} />
          Login
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;