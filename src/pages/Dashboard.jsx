import { Link } from "react-router-dom";

function Dashboard() {
  const username = localStorage.getItem("username") || "User";

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome, {username}!
        </h1>

        <p className="text-gray-600 mb-8">
          Welcome to your PrimeHaven Dashboard.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Properties */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="text-4xl mb-4">🏠</div>

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Properties
            </h2>

            <p className="text-gray-600 mb-5">
              Browse available properties and view their details.
            </p>

            <Link
              to="/properties"
              className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              View Properties
            </Link>
          </div>

          {/* Visits */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="text-4xl mb-4">📅</div>

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              My Visits
            </h2>

            <p className="text-gray-600 mb-5">
              View and manage your scheduled property visits.
            </p>

            <Link
              to="/my-visits"
              className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              My Visits
            </Link>
          </div>

          {/* Home */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="text-4xl mb-4">🏡</div>

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              PrimeHaven
            </h2>

            <p className="text-gray-600 mb-5">
              Find your perfect property with PrimeHaven.
            </p>

            <Link
              to="/"
              className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Go Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;