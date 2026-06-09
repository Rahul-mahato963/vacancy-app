
"use client";

import { use } from "react";
import { jobs } from "@/app/data/jobs";
import { notFound } from "next/navigation";
import Link from "next/link";

export default function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const job = jobs.find((item) => item.id === id);

  if (!job) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">{job.title}</h1>
      

      <div className="space-y-2 mb-8">
        <p>
          <strong>Company:</strong> {job.company}
        </p>

        <p>
          <strong>Location:</strong> {job.location}
        </p>

        <p>
          <strong>Salary:</strong> {job.salary}
        </p>

        <p>
          <strong>Job Type:</strong> {job.type}
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-3">
          Job Description
        </h2>

        <p>{job.description}</p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-3">
          Responsibilities
        </h2>

        <ul className="list-disc pl-6">
          {job.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-3">
          Requirements
        </h2>

        <ul className="list-disc pl-6">
          {job.requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
     <div>
   <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
        Apply Now
      </button>

      <Link href="/jobs">
      <button className="bg-red-600 text-white px-6 py-3 rounded-lg ml-4">
        Cancel
      </button>
      </Link>
      


     </div>
    

     
      
    </div>
  );
}