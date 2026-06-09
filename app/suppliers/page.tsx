"use client";

import { useEffect } from "react";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../componets/navbar";

const suppliers = [
  {
    name: "ABC Technologies",
    industry: "Information Technology",
    location: "Kathmandu, Nepal",
    jobs: "25 Open Positions",
    logo: "/companies/company-1.png",
  },
  {
    name: "Global Bank Nepal",
    industry: "Banking & Finance",
    location: "Lalitpur, Nepal",
    jobs: "12 Open Positions",
    logo: "/companies/company-2.png",
  },
  {
    name: "Everest Healthcare",
    industry: "Healthcare",
    location: "Pokhara, Nepal",
    jobs: "18 Open Positions",
    logo: "/companies/company-3.png",
  },
  {
    name: "Nepal Telecom Services",
    industry: "Telecommunications",
    location: "Kathmandu, Nepal",
    jobs: "30 Open Positions",
    logo: "/companies/company-4.png",
  },
  {
    name: "Himalayan Education Group",
    industry: "Education",
    location: "Bhaktapur, Nepal",
    jobs: "10 Open Positions",
    logo: "/companies/company-5.png",
  },
  {
    name: "Mountain Hospitality",
    industry: "Hospitality",
    location: "Chitwan, Nepal",
    jobs: "15 Open Positions",
    logo: "/companies/company-6.png",
  },
];

const benefits = [
  "Access to Thousands of Job Seekers",
  "Employer Branding Opportunities",
  "Quick Job Posting Process",
  "Targeted Candidate Reach",
  "Recruitment Support",
  "Company Profile Showcase",
];

export default function SuppliersPage() {
  return (
    <main className="bg-white">
       <Navbar/>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Our Hiring Partners
          </h1>

          <p className="max-w-3xl mx-auto text-lg">
            We collaborate with leading organizations, businesses,
            institutions, and employers across Nepal to connect
            talented professionals with exciting career opportunities.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Trusted Employers
          </h2>

          <p className="text-gray-600 leading-8">
            Our network of hiring partners includes companies from
            technology, banking, healthcare, education, hospitality,
            manufacturing, and many other industries. Together, we help
            job seekers find meaningful careers and assist employers in
            hiring top talent.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold text-blue-600">500+</h3>
              <p className="text-gray-600">Partner Companies</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-600">10K+</h3>
              <p className="text-gray-600">Job Opportunities</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-600">50+</h3>
              <p className="text-gray-600">Industries</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-600">5K+</h3>
              <p className="text-gray-600">Successful Placements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Featured Hiring Partners
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {suppliers.map((company) => (
              <div
                key={company.name}
                className="border rounded-2xl p-6 hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16">
                    <Image
                      src={company.logo}
                      alt={company.name}
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">
                      {company.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {company.industry}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-gray-600">
                  <p>📍 {company.location}</p>
                  <p>💼 {company.jobs}</p>
                </div>

                <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg">
                  View Jobs
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Companies Partner With Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="bg-white border rounded-xl p-6 text-center"
              >
                <h3 className="font-medium">
                  {benefit}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Industries We Serve
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Information Technology",
              "Banking",
              "Healthcare",
              "Education",
              "Manufacturing",
              "Retail",
              "Hospitality",
              "Telecommunications",
              "Engineering",
              "Construction",
              "NGO / INGO",
              "Government Sector",
            ].map((industry) => (
              <span
                key={industry}
                className="px-5 py-3 border rounded-full"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Become Partner */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Become a Hiring Partner
          </h2>

          <p className="mb-8 text-lg">
            Reach thousands of active job seekers and grow your team
            with qualified professionals from across Nepal.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold"
          >
            Partner With Us
          </Link>
        </div>
      </section>
    </main>
  );
}