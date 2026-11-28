function Register() {

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          Create Account
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Join PrimeHaven today
        </p>

        <form className="mt-8">

          <label className="block font-medium">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border rounded-lg px-4 py-3 mt-2"
          />


          <label className="block font-medium mt-5">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter email"
            className="w-full border rounded-lg px-4 py-3 mt-2"
          />


          <label className="block font-medium mt-5">
            Password
          </label>

          <input
            type="password"
            placeholder="Create password"
            className="w-full border rounded-lg px-4 py-3 mt-2"
          />


          <label className="block font-medium mt-5">
            Role
          </label>

          <select className="w-full border rounded-lg px-4 py-3 mt-2">

            <option value="BUYER">
              Buyer
            </option>

            <option value="AGENT">
              Agent
            </option>

          </select>


          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6"
          >
            Create Account
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;