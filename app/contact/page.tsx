"use client";
import { useEffect } from "react";
import Link from "next/link";
import Navbar from "../componets/navbar";

export default function ContactPage() {
  return (
    <main className="bg-white">
       <Navbar/>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Contact Us
          </h1>

          <p className="max-w-3xl mx-auto text-lg">
            Have questions, suggestions, or business inquiries?
            We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4">
                Email
              </h3>
              <p className="text-gray-600">
                info@vacancyinnepal.com
              </p>
            </div>

            <div className="border rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4">
                Phone
              </h3>
              <p className="text-gray-600">
                +977 9768955609
              </p>
            </div>

            <div className="border rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4">
                Address
              </h3>
              <p className="text-gray-600">
                Kathmandu, Nepal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-2xl border p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Send Us a Message
            </h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-medium">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Working Hours */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Working Hours
          </h2>

          <div className="border rounded-2xl p-8">
            <div className="flex justify-between py-3 border-b">
              <span>Monday - Friday</span>
              <span>9:00 AM - 6:00 PM</span>
            </div>

            <div className="flex justify-between py-3 border-b">
              <span>Saturday</span>
              <span>10:00 AM - 2:00 PM</span>
            </div>

            <div className="flex justify-between py-3">
              <span>Sunday</span>
              <span>Closed</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div className="border rounded-xl p-6 bg-white">
              <h3 className="font-semibold mb-2">
                How can I apply for jobs?
              </h3>
              <p className="text-gray-600">
                Browse available jobs and click the Apply button on
                the job listing page.
              </p>
            </div>

            <div className="border rounded-xl p-6 bg-white">
              <h3 className="font-semibold mb-2">
                Can employers post jobs?
              </h3>
              <p className="text-gray-600">
                Yes, employers can contact us to publish job
                vacancies and reach qualified candidates.
              </p>
            </div>

            <div className="border rounded-xl p-6 bg-white">
              <h3 className="font-semibold mb-2">
                Are job listings verified?
              </h3>
              <p className="text-gray-600">
                We strive to publish vacancies from reliable and
                trusted sources.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Find Your Next Opportunity?
          </h2>

          <p className="mb-8 text-lg">
            Explore thousands of jobs and connect with leading
            employers today.
          </p>

          <Link
            href="/jobs"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold"
          >
            Browse Jobs
          </Link>
        </div>
      </section>
    </main>
  );
}