"use client"

import { useEffect, useState } from "react";

const jobsData = [
  { title: "Senior Frontend Engineer", type: "Remote • Full Time" },
  { title: "Backend Developer", type: "Hybrid • Full Time" },
  { title: "React Developer", type: "Remote • Contract" },
  { title: "Full Stack Engineer", type: "Onsite • Full Time" },
  { title: "UI/UX Designer", type: "Remote • Part Time" },
  { title: "DevOps Engineer", type: "Remote • Full Time" },
  { title: "Mobile App Developer", type: "Hybrid • Contract" },
  { title: "Python Django Developer", type: "Remote • Full Time" },
];

export default function Hero() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 5;

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % jobsData.length);
    }, 2000); // change every 2 sec

    return () => clearInterval(interval);
  }, []);

  const visibleJobs = jobsData
    .concat(jobsData)
    .slice(startIndex, startIndex + visibleCount);

  return (
    <section className="bg-gradient-to-r from-[#0B122B] to-[#1E3A8A] text-white mt-2">
      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT SIDE */}
          <div>
            <span className="bg-orange-500 px-3 py-1 rounded-full text-sm">
              Nepal's Smart Job Portal
            </span>

            <h1 className="text-5xl font-bold mt-6 leading-tight">
              Find Your Dream Career In Nepal
            </h1>

            <p className="mt-5 text-slate-300">
              Search thousands of verified openings from top companies across Nepal.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-blue-600 px-6 py-3 rounded-lg">
                Search Jobs
              </button>

              <button className="bg-white text-black px-6 py-3 rounded-lg">
                Upload Resume
              </button>
            </div>

            <div className="bg-white rounded-xl p-3 mt-10 flex gap-3">
              <input
                placeholder="Job title..."
                className="flex-1 outline-none text-black"
              />

              <button className="bg-orange-500 text-white px-6 py-2 rounded-lg">
                Search
              </button>
            </div>
          </div>

          {/* RIGHT SIDE - HOT JOBS */}
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 h-[450px] overflow-hidden">
            
            <h3 className="font-semibold text-xl mb-6 sticky top-0 bg-slate-700 py-2 text-center">
              Hot Jobs
            </h3>

            <div className="space-y-4">
              {visibleJobs.map((job, index) => (
                <div
                  key={index}
                  className="bg-white/10 p-4 rounded-lg transition-all duration-400"
                >
                  <h4 className="font-medium">{job.title}</h4>
                  <p className="text-sm text-slate-300">{job.type}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}