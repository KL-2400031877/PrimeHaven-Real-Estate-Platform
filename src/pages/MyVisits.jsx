import { useEffect, useState } from "react";
import axios from "axios";

function MyVisits() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const clientId = localStorage.getItem("username");

  useEffect(() => {
    fetchVisits();
  }, []);

  const fetchVisits = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `/api/visits/client/${clientId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setVisits(response.data);
    } catch (err) {
      console.error("Error loading visits:", err);
      setError("Failed to load visits.");
    } finally {
      setLoading(false);
    }
  };

  const cancelVisit = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`/api/visits/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Visit cancelled successfully.");
      fetchVisits();
    } catch (err) {
      console.error("Error cancelling visit:", err);
      alert("Failed to cancel visit.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading visits...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          My Visits
        </h1>

        <p className="text-gray-600 mb-8">
          View and manage your scheduled property visits.
        </p>

        {error && (
          <p className="text-red-500 mb-6">
            {error}
          </p>
        )}

        {visits.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <div className="text-5xl mb-4">📅</div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No Visits Scheduled
            </h2>

            <p className="text-gray-600">
              You haven't scheduled any property visits yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {visits.map((visit) => (
              <div
                key={visit.id}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Property ID: {visit.propertyId}
                </h2>

                <div className="space-y-2 text-gray-600">
                  <p>
                    <strong>Client:</strong>{" "}
                    {visit.clientName}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {visit.clientEmail}
                  </p>

                  <p>
                    <strong>Date & Time:</strong>{" "}
                    {visit.visitDateTime}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`font-semibold ${
                        visit.status === "SCHEDULED"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {visit.status}
                    </span>
                  </p>
                </div>

                {visit.status === "SCHEDULED" && (
                  <button
                    onClick={() => cancelVisit(visit.id)}
                    className="w-full bg-red-500 text-white py-2 rounded-lg mt-5 hover:bg-red-600"
                  >
                    Cancel Visit
                  </button>
                )}
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}

export default MyVisits;