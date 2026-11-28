import { Search, Home as HomeIcon, Building2, KeyRound } from "lucide-react";
import PropertyCard from "../components/PropertyCard";

const properties = [
  {
    id: 1,
    title: "Luxury 3 BHK Apartment",
    location: "Vijayawada",
    price: "85 Lakhs",
    bedrooms: 3,
    bathrooms: 2,
    area: 1850,
    status: "AVAILABLE",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
  },
  {
    id: 2,
    title: "Modern Family Villa",
    location: "Hyderabad",
    price: "1.25 Cr",
    bedrooms: 4,
    bathrooms: 3,
    area: 2800,
    status: "AVAILABLE",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
  {
    id: 3,
    title: "Premium City Apartment",
    location: "Visakhapatnam",
    price: "65 Lakhs",
    bedrooms: 2,
    bathrooms: 2,
    area: 1400,
    status: "AVAILABLE",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"
  }
];

function Home() {

  return (
    <div>

      {/* HERO */}

      <section className="bg-blue-700 text-white">

        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="max-w-3xl">

            <p className="text-blue-200 text-lg mb-4">
              PRIMEHAVEN REAL ESTATE NETWORK
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Find a place
              <br />
              you'll love to live.
            </h1>

            <p className="text-blue-100 text-lg mt-6">
              Discover premium homes, apartments, villas and
              commercial properties across India.
            </p>

          </div>

          {/* SEARCH BOX */}

          <div className="bg-white rounded-2xl p-3 mt-10 max-w-4xl">

            <div className="flex flex-col md:flex-row gap-3">

              <div className="flex items-center gap-3 flex-1 px-4">

                <Search className="text-gray-500" />

                <input
                  type="text"
                  placeholder="Search city, locality or property"
                  className="outline-none w-full text-gray-700"
                />

              </div>

              <select className="px-5 py-3 text-gray-700 border rounded-lg">
                <option>Buy</option>
                <option>Rent</option>
                <option>Commercial</option>
              </select>

              <button className="bg-blue-600 px-8 py-3 rounded-lg font-semibold">
                Search
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* PROPERTY TYPES */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center">

          <h2 className="text-3xl font-bold">
            Explore Properties
          </h2>

          <p className="text-gray-500 mt-2">
            Find the perfect property for your needs
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="p-8 bg-blue-50 rounded-2xl text-center">
            <HomeIcon
              size={40}
              className="mx-auto text-blue-600"
            />

            <h3 className="text-xl font-bold mt-4">
              Residential
            </h3>

            <p className="text-gray-500 mt-2">
              Apartments, Villas & Houses
            </p>
          </div>


          <div className="p-8 bg-green-50 rounded-2xl text-center">
            <Building2
              size={40}
              className="mx-auto text-green-600"
            />

            <h3 className="text-xl font-bold mt-4">
              Commercial
            </h3>

            <p className="text-gray-500 mt-2">
              Offices, Shops & Buildings
            </p>
          </div>


          <div className="p-8 bg-purple-50 rounded-2xl text-center">
            <KeyRound
              size={40}
              className="mx-auto text-purple-600"
            />

            <h3 className="text-xl font-bold mt-4">
              Rental
            </h3>

            <p className="text-gray-500 mt-2">
              Homes & Commercial Rentals
            </p>
          </div>

        </div>

      </section>


      {/* FEATURED PROPERTIES */}

      <section className="bg-gray-50 py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold">
            Featured Properties
          </h2>

          <p className="text-gray-500 mt-2">
            Handpicked properties from PrimeHaven
          </p>


          <div className="grid md:grid-cols-3 gap-8 mt-10">

            {properties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}

          </div>

        </div>

      </section>


      {/* WHY PRIMEHAVEN */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center">

          <h2 className="text-3xl font-bold">
            Why Choose PrimeHaven?
          </h2>

        </div>


        <div className="grid md:grid-cols-4 gap-8 mt-12">

          <div className="text-center">
            <div className="text-4xl">🏠</div>
            <h3 className="font-bold mt-3">
              Verified Properties
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Trusted and verified property listings.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl">👨‍💼</div>
            <h3 className="font-bold mt-3">
              Trusted Agents
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Connect with professional agents.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl">📅</div>
            <h3 className="font-bold mt-3">
              Easy Scheduling
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Schedule property visits instantly.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl">🔐</div>
            <h3 className="font-bold mt-3">
              Secure Platform
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              JWT-secured user authentication.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;