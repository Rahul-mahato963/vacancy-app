"use client";

import { useEffect } from "react";

import Link from "next/link";
import Navbar from "../componets/navbar";

const jobSeekerServices = [
  {
    title: "Latest Job Listings",
    description:
      "Access thousands of updated job opportunities from various industries and sectors.",
  },
  {
    title: "Government Jobs",
    description:
      "Find the latest government vacancies and public sector opportunities.",
  },
  {
    title: "Internship Opportunities",
    description:
      "Discover internships and entry-level positions to start your career.",
  },
  {
    title: "Career Guidance",
    description:
      "Get resources and insights to improve your career growth and job search strategy.",
  },
];

const employerServices = [
  {
    title: "Job Posting",
    description:
      "Publish job vacancies and reach qualified candidates quickly.",
  },
  {
    title: "Candidate Reach",
    description:
      "Connect with a large pool of active job seekers across multiple industries.",
  },
  {
    title: "Employer Branding",
    description:
      "Promote your company and attract top talent through enhanced visibility.",
  },
  {
    title: "Recruitment Support",
    description:
      "Streamline your hiring process with our recruitment solutions.",
  },
];

const features = [
  "Verified Job Listings",
  "Easy Job Search",
  "Fast Application Process",
  "Mobile Friendly Platform",
  "Regular Vacancy Updates",
  "Trusted Recruitment Information",
];

export default function ServicesPage() {
  return (
    <main className="bg-white">
       <Navbar/>
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Our Services
          </h1>

          <p className="max-w-3xl mx-auto text-lg">
            Helping job seekers discover opportunities and employers
            connect with the right talent through a reliable and
            efficient recruitment platform.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">
            What We Do
          </h2>

          <p className="text-gray-600 leading-8">
            Vacancy In Nepal provides a centralized platform where
            job seekers can discover career opportunities and employers
            can find qualified candidates. Our goal is to simplify
            recruitment and make job searching faster, easier, and
            more accessible.
          </p>
        </div>
      </section>

      {/* Job Seeker Services */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Services For Job Seekers
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {jobSeekerServices.map((service) => (
              <div
                key={service.title}
                className="bg-white p-8 rounded-xl border hover:shadow-md transition"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Employer Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Services For Employers
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {employerServices.map((service) => (
              <div
                key={service.title}
                className="border p-8 rounded-xl hover:shadow-md transition"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature}
                className="bg-white border rounded-xl p-6 text-center"
              >
                <h3 className="font-semibold">
                  {feature}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold">10K+</h3>
              <p>Jobs Posted</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">5K+</h3>
              <p>Job Seekers</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">500+</h3>
              <p>Employers</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">50+</h3>
              <p>Job Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="border rounded-xl p-6 text-center">
              <h3 className="text-xl font-bold mb-3">01</h3>
              <p>Create Profile</p>
            </div>

            <div className="border rounded-xl p-6 text-center">
              <h3 className="text-xl font-bold mb-3">02</h3>
              <p>Search Jobs</p>
            </div>

            <div className="border rounded-xl p-6 text-center">
              <h3 className="text-xl font-bold mb-3">03</h3>
              <p>Apply Online</p>
            </div>

            <div className="border rounded-xl p-6 text-center">
              <h3 className="text-xl font-bold mb-3">04</h3>
              <p>Get Hired</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready To Start Your Career Journey?
          </h2>

          <p className="text-gray-600 mb-8">
            Explore thousands of opportunities and connect with
            leading employers today.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/jobs"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Browse Jobs
            </Link>

            <Link
              href="/contact"
              className="border px-6 py-3 rounded-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}