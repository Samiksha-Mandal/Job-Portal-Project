function Register() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Register
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="border p-3 rounded-lg w-full mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded-lg w-full mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded-lg w-full mb-4"
        />

        <button className="bg-blue-600 text-white w-full py-3 rounded-lg">
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;