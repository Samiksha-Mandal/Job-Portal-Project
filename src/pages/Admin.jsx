function Admin() {
  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold">Users</h2>
          <p className="text-4xl mt-4">120</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold">Jobs</h2>
          <p className="text-4xl mt-4">35</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold">Applications</h2>
          <p className="text-4xl mt-4">240</p>
        </div>

      </div>
    </div>
  );
}

export default Admin;