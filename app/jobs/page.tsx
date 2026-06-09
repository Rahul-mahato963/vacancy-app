"use client"
import Link from "next/link";
import { jobs } from "../data/jobs"; 

export default function JobsPage() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Latest Jobs
      </h1>

      <div className="grid md:grid-cols-3 gap-3">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="border rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold">
              {job.title}
            </h2>

            <p>{job.company}</p>
            <p>{job.location}</p>

            <Link
              href={`/jobs/${job.id}`}
              className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}