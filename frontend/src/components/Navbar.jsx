import { useNavigate, Link } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-blue-600 text-white shadow">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Left */}
        <div>
          <h1 className="text-2xl font-bold">
            Store Rating System
          </h1>

          {user && (
            <p className="text-sm text-blue-100 mt-1">
              Welcome, <span className="font-semibold">{user.name}</span>
              {" "}
              ({user.role})
            </p>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">

          <Link
            to="/change-password"
            className="bg-yellow-500 px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
          >
            Change Password
          </Link>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

export default Navbar;