import { MapPin, BedDouble, Bath, Square } from "lucide-react";
import { Link } from "react-router-dom";

function PropertyCard({ property }) {

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={property.image}
        alt={property.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <div className="flex justify-between items-center">

          <h2 className="text-xl font-bold text-gray-800">
            {property.title}
          </h2>

          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
            {property.status}
          </span>

        </div>

        <div className="flex items-center gap-2 text-gray-500 mt-2">
          <MapPin size={17} />
          {property.location}
        </div>

        <h3 className="text-2xl font-bold text-blue-600 mt-4">
          ₹{property.price}
        </h3>

        <div className="flex gap-5 mt-4 text-gray-600">

          <span className="flex gap-1">
            <BedDouble size={18} />
            {property.bedrooms}
          </span>

          <span className="flex gap-1">
            <Bath size={18} />
            {property.bathrooms}
          </span>

          <span className="flex gap-1">
            <Square size={18} />
            {property.area} sq.ft
          </span>

        </div>

        <Link
          to={`/properties/${property.id}`}
          className="block text-center bg-blue-600 text-white mt-5 py-3 rounded-lg hover:bg-blue-700"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default PropertyCard;