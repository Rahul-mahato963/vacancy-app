"use client";

import { useEffect } from "react";

import Link from "next/link";
import Navbar from "../componets/navbar";

export default function AboutPage() {
  return (
    <main className="bg-white">
       <Navbar/>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About Vacancy In Nepal
          </h1>

          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            Connecting talented job seekers with the right opportunities across
            Nepal. We help professionals discover careers and employers find
            qualified candidates.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Vacancy In Nepal is a modern job portal dedicated to helping
              job seekers find employment opportunities and employers connect
              with skilled professionals. We publish job vacancies from
              government organizations, private companies, NGOs, INGOs,
              educational institutions, banks, and many other sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To bridge the gap between employers and job seekers by
                providing a reliable, transparent, and easy-to-use recruitment
                platform that simplifies the hiring process.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To become Nepal's most trusted job portal by empowering
                professionals and organizations through innovative recruitment
                solutions and technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="border rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-6">
                For Job Seekers
              </h3>

              <ul className="space-y-3 text-gray-600">
                <li>✓ Latest Job Vacancies</li>
                <li>✓ Government Jobs</li>
                <li>✓ Private Sector Jobs</li>
                <li>✓ NGO / INGO Opportunities</li>
                <li>✓ Internship Listings</li>
                <li>✓ Career Growth Opportunities</li>
                <li>✓ Easy Application Access</li>
              </ul>
            </div>

            <div className="border rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-6">
                For Employers
              </h3>

              <ul className="space-y-3 text-gray-600">
                <li>✓ Job Posting Services</li>
                <li>✓ Candidate Reach</li>
                <li>✓ Employer Branding</li>
                <li>✓ Recruitment Support</li>
                <li>✓ Faster Hiring Process</li>
                <li>✓ Access to Skilled Talent</li>
                <li>✓ Targeted Recruitment Solutions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Verified Job Listings",
              "Regular Updates",
              "Trusted Information",
              "User-Friendly Platform",
              "Fast Job Search",
              "Mobile Friendly",
            ].map((item) => (
              <div
                key={item}
                className="bg-white p-6 rounded-xl shadow-sm text-center"
              >
                <h3 className="font-semibold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="border p-6 rounded-xl">
              <h3 className="font-bold mb-3">Transparency</h3>
              <p className="text-gray-600 text-sm">
                We provide clear and accurate job information.
              </p>
            </div>

            <div className="border p-6 rounded-xl">
              <h3 className="font-bold mb-3">Reliability</h3>
              <p className="text-gray-600 text-sm">
                We update vacancies regularly from trusted sources.
              </p>
            </div>

            <div className="border p-6 rounded-xl">
              <h3 className="font-bold mb-3">Accessibility</h3>
              <p className="text-gray-600 text-sm">
                Opportunities should be available to everyone.
              </p>
            </div>

            <div className="border p-6 rounded-xl">
              <h3 className="font-bold mb-3">Innovation</h3>
              <p className="text-gray-600 text-sm">
                We continuously improve our platform and services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold">10K+</h3>
              <p>Job Listings</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">5K+</h3>
              <p>Users</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">500+</h3>
              <p>Employers</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">50+</h3>
              <p>Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>

          <p className="text-gray-600 mb-8">
            Have questions, suggestions, or business inquiries? We'd love to
            hear from you.
          </p>

          <div className="space-y-3 text-lg">
            <p>Email: info@vacancyinnepal.com</p>
            <p>Phone: +977 9768955609</p>
            <p>Kathmandu, Nepal</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Start Your Career Journey Today
          </h2>

          <p className="text-gray-600 mb-8">
            Explore the latest job opportunities and take the next step toward
            your dream career.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/jobs"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Browse Jobs
            </Link>

            <Link
              href="/contact"
              className="border border-gray-300 px-6 py-3 rounded-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}