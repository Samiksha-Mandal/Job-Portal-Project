import { useState } from "react";

const jobsData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Remote",
    salary: "₹60,000",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Microsoft",
    location: "Delhi",
    salary: "₹75,000",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Adobe",
    location: "Bangalore",
    salary: "₹55,000",
  },
  {
    id: 4,
    title: "React Developer",
    company: "Amazon",
    location: "Hyderabad",
    salary: "₹90,000",
  },
];

function Jobs() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobsData.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <div className="text-center py-16 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <h1 className="text-5xl font-bold mb-4">
          Find Your Dream Job
        </h1>

        <p className="text-lg mb-6">
          Search jobs from top companies and apply instantly
        </p>

        <input
          type="text"
          placeholder="Search jobs..."
          className="w-full md:w-1/2 p-4 rounded-lg text-black outline-none"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Job Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 p-8">

        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {job.title}
            </h2>

            <p className="text-gray-600 mb-1">
              {job.company}
            </p>

            <p className="text-gray-500 mb-1">
              📍 {job.location}
            </p>

            <p className="text-green-600 font-semibold mb-4">
              {job.salary}
            </p>

            <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;