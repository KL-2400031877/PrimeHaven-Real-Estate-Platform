import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
         "/api/properties",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProperties(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load properties.");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading properties...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-xl">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Available Properties
        </h1>

        <p className="text-gray-600 mb-8">
          Find your perfect property with PrimeHaven.
        </p>

        {properties.length === 0 ? (
          <p className="text-gray-600">
            No properties available.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              >

                {/* Property Image */}
                <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-white text-5xl">
                    🏠
                  </span>
                </div>

                <div className="p-6">

                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    {property.title}
                  </h2>

                  <p className="text-gray-600 mb-3">
                    📍 {property.location}
                  </p>

                  <p className="text-2xl font-bold text-blue-600 mb-4">
                    ₹{Number(property.price).toLocaleString("en-IN")}
                  </p>

                  <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-5">
                    <div>
                      🛏️ {property.bedrooms} Beds
                    </div>

                    <div>
                      🛁 {property.bathrooms} Baths
                    </div>

                    <div>
                      📐 {property.area} sq.ft
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">

                    <span className="text-sm font-medium">
                      {property.propertyType}
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        property.status === "AVAILABLE"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {property.status}
                    </span>

                  </div>

                  <Link
                    to={`/properties/${property.id}`}
                    className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    View Details
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Properties;

