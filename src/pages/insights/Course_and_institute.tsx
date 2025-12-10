import React, { useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

const institutionsData = [
  {
    id: 1,
    name: "Academy of Media and Design",
    location: "Kerala",
    logo: "https://exam-express.com/assets/img/ProfilePics/12345.png",
  },
  {
    id: 2,
    name: "Arena Animation",
    location: "Multiple Locations",
    logo: "https://exam-express.com/assets/img/ProfilePics/104.jpg",
  },
  {
    id: 3,
    name: "Ayjo's NOVA Educational institutions",
    location: "Kerala",
    logo: "https://exam-express.com/assets/img/ProfilePics/agam.jpg",
  },
  {
    id: 4,
    name: "Creative Hut institute of photography",
    location: "Kerala",
    logo: "https://exam-express.com/assets/img/ProfilePics/ficsi.png",
  },

];

export default function CourseAndInstitute() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return institutionsData;
    return institutionsData.filter(
      (it) =>
        it.name.toLowerCase().includes(query) ||
        it.location.toLowerCase().includes(query)
    );
  }, [q]);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Affiliated Institutions
            </h1>
          </div>
        </div>

        {/* Search */}
        <div className="mt-6">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
                  </svg>
                </span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search for courses and institutions"
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 shadow-sm focus:ring-0 focus:border-indigo-400"
                />
              </div>
            </div>
            {/* <button onClick={() => {}} className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow">
              Search
            </button> */}
          </div>
        </div>

        <div className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((inst) => (
              <div key={inst.id}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
                <div className="w-40 h-28 flex items-center justify-center bg-gray-50 rounded-md border overflow-hidden mb-4">
                  {inst.logo ? (
                    <img
                      src={inst.logo}
                      alt={inst.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <svg width="80" height="40" viewBox="0 0 80 40" fill="none">
                      <rect width="80" height="40" rx="6" fill="#eef2ff" />
                      <text x="50%" y="55%" textAnchor="middle" alignmentBaseline="middle" fontSize="10" fill="#7c3aed">
                        Logo
                      </text>
                    </svg>
                  )}
                </div>

                <h3 className="font-semibold text-gray-800 text-sm leading-snug">
                  {inst.name}
                </h3>
                <p className="mt-2 text-xs text-gray-500">{inst.location}</p>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-12 text-center text-gray-500">
              No institutions found. Try another search.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
