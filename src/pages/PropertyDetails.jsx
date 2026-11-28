import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`/api/properties/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProperty(response.data);
    } catch (err) {
      console.error("Error loading property:", err);
      setError("Failed to load property details.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading property details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-red-500 text-xl mb-5">{error}</p>

        <Link
          to="/properties"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Back to Properties
        </Link>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-xl text-gray-600 mb-5">
          Property not found.
        </p>

        <Link
          to="/properties"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <Link
          to="/properties"
          className="inline-block mb-6 text-blue-600 font-semibold hover:underline"
        >
          ← Back to Properties
        </Link>

        {/* Property Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Image Area */}
          <div className="h-72 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
            <span className="text-8xl">🏠</span>
          </div>

          <div className="p-8">

            {/* Title and Status */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>
                <h1 className="text-4xl font-bold text-gray-800">
                  {property.title}
                </h1>

                <p className="text-gray-600 text-lg mt-2">
                  📍 {property.location}
                </p>
              </div>

              <span
                className={`px-4 py-2 rounded-full font-semibold ${
                  property.status === "AVAILABLE"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {property.status}
              </span>
            </div>

            {/* Price */}
            <div className="mt-6">
              <p className="text-3xl font-bold text-blue-600">
                ₹{Number(property.price).toLocaleString("en-IN")}
              </p>
            </div>

            {/* Property Information */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-500 text-sm">Property Type</p>
                <p className="font-bold text-gray-800 mt-1">
                  {property.propertyType}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-500 text-sm">Bedrooms</p>
                <p className="font-bold text-gray-800 mt-1">
                  🛏️ {property.bedrooms}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-500 text-sm">Bathrooms</p>
                <p className="font-bold text-gray-800 mt-1">
                  🛁 {property.bathrooms}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-500 text-sm">Area</p>
                <p className="font-bold text-gray-800 mt-1">
                  📐 {property.area} sq.ft
                </p>
              </div>

            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Description
              </h2>

              <p className="text-gray-600 leading-7">
                {property.description ||
                  "No description available for this property."}
              </p>
            </div>

            {/* Agent */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Agent Information
              </h2>

              <p className="text-gray-600">
                Agent ID: {property.agentId}
              </p>
            </div>

            {/* Schedule Visit */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">

              {property.status === "AVAILABLE" ? (
                <button
                  onClick={() =>
                    navigate(`/schedule-visit/${property.id}`)
                  }
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                >
                  📅 Schedule a Visit
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 bg-gray-400 text-white py-3 rounded-lg font-semibold cursor-not-allowed"
                >
                  Property Not Available
                </button>
              )}

              <Link
                to="/properties"
                className="flex-1 text-center border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50"
              >
                View All Properties
              </Link>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;