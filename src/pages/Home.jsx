function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-100 to-purple-100">

      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center text-center px-6 py-32">

        <h1 className="text-6xl font-extrabold text-gray-800 mb-6">
          Welcome to Job Portal
        </h1>

        <p className="text-xl text-gray-600 mb-8">
          Find Your Dream Job Easily 🚀
        </p>

        <div className="flex gap-4">

          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-2xl shadow-lg transition duration-300">
            Explore Jobs
          </button>

          <button className="bg-white text-gray-700 px-8 py-3 rounded-2xl shadow-lg hover:bg-gray-100 transition duration-300">
            Learn More
          </button>

        </div>

      </div>

    </div>
  );
}

export default Home;