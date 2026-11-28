import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function ScheduleVisit() {
  const { propertyId } = useParams();
  const navigate = useNavigate();

  const [clientName, setClientName] = useState(
    localStorage.getItem("username") || ""
  );
  const [clientEmail, setClientEmail] = useState("");
  const [visitDateTime, setVisitDateTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "/api/visits",
        {
          propertyId: Number(propertyId),
          clientId: localStorage.getItem("username"),
          clientName: clientName,
          clientEmail: clientEmail,
          visitDateTime: visitDateTime,
          status: "SCHEDULED",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Property visit scheduled successfully!");

      navigate("/my-visits");
    } catch (err) {
      console.error("Error scheduling visit:", err);

      setError(
        err.response?.data?.message ||
          "Failed to schedule property visit."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-2xl mx-auto">

        <Link
          to={`/properties/${propertyId}`}
          className="inline-block mb-6 text-blue-600 font-semibold hover:underline"
        >
          ← Back to Property
        </Link>

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-3xl font-bold text-gray-800">
            Schedule Property Visit
          </h1>

          <p className="text-gray-600 mt-2 mb-8">
            Schedule a guided visit for Property #{propertyId}
          </p>

          <form onSubmit={handleSubmit}>

            {/* Property ID */}
            <div className="mb-5">
              <label className="block font-medium text-gray-700 mb-2">
                Property ID
              </label>

              <input
                type="text"
                value={propertyId}
                disabled
                className="w-full border rounded-lg px-4 py-3 bg-gray-100"
              />
            </div>

            {/* Client Name */}
            <div className="mb-5">
              <label className="block font-medium text-gray-700 mb-2">
                Your Name
              </label>

              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Enter your name"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="block font-medium text-gray-700 mb-2">
                Email
              </label>

              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Date and Time */}
            <div className="mb-5">
              <label className="block font-medium text-gray-700 mb-2">
                Visit Date & Time
              </label>

              <input
                type="datetime-local"
                value={visitDateTime}
                onChange={(e) => setVisitDateTime(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-500 text-sm mb-5">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading
                ? "Scheduling..."
                : "Schedule Visit"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default ScheduleVisit;