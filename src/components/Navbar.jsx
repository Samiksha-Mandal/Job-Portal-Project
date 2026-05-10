import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white/70 backdrop-blur-md shadow-md px-8 py-4 flex justify-between items-center sticky top-0">

      <h1 className="text-3xl font-extrabold text-blue-600">
        Job Portal
      </h1>

      <div className="space-x-6 text-gray-700 font-medium">

        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>

        <Link to="/jobs" className="hover:text-blue-600">
          Jobs
        </Link>

        <Link to="/login" className="hover:text-blue-600">
          Login
        </Link>

        <Link to="/register" className="hover:text-blue-600">
          Register
        </Link>

        <Link to="/admin" className="hover:text-blue-600">
          Admin
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;