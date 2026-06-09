"use client";

import { useEffect } from "react";

import Image from "next/image";
import Navbar from "../componets/navbar";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Python",
  "Django",
  "Git & GitHub",
];

const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "ABC Technology Pvt. Ltd.",
    duration: "2022 - Present",
  },
  {
    role: "Web Development Trainer",
    company: "XYZ Institute",
    duration: "2020 - 2022",
  },
];

const courses = [
  "Full Stack Web Development",
  "React & Next.js",
  "JavaScript Mastery",
  "Python Programming",
  "Django Development",
];

const testimonials = [
  {
    name: "Amit Sharma",
    message:
      "The training was practical and industry-focused. It helped me land my first developer job.",
  },
  {
    name: "Priya Singh",
    message:
      "One of the best trainers I've learned from. Concepts were explained clearly with real projects.",
  },
];

export default function TrainerPage() {
  return (
    <main className="bg-white">
       <Navbar/>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-4">
                Rahul Kumar Mahato
              </h1>

              <p className="text-xl mb-6">
                Full Stack Developer & Professional Trainer
              </p>

              <p className="text-blue-100">
                Helping students and professionals master modern web
                development through hands-on learning and real-world projects.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-72 h-72 relative rounded-full overflow-hidden border-4 border-white">
                <Image
                  src="/rahu.jpg"
                  alt="Trainer"
                  fill
                  className="object-cover mt-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 border-b">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h2 className="text-4xl font-bold text-blue-600">5+</h2>
              <p className="text-gray-600">Years Experience</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-blue-600">2000+</h2>
              <p className="text-gray-600">Students Trained</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-blue-600">50+</h2>
              <p className="text-gray-600">Projects Mentored</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-blue-600">10+</h2>
              <p className="text-gray-600">Courses Created</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Trainer */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">
            About The Trainer
          </h2>

          <p className="text-gray-600 leading-8">
            Rahul Kumar Mahato is a Full Stack Developer and Technical
            Trainer specializing in React, Next.js, Node.js, TypeScript,
            Python, and modern web technologies. He has trained thousands
            of students and working professionals through project-based
            learning programs designed to build practical skills and
            industry readiness.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Technical Expertise
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-5 py-3 bg-white border rounded-full shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10">
            Professional Experience
          </h2>

          <div className="space-y-6">
            {experiences.map((exp) => (
              <div
                key={exp.role}
                className="border rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold">
                  {exp.role}
                </h3>

                <p className="text-blue-600 font-medium">
                  {exp.company}
                </p>

                <p className="text-gray-500">
                  {exp.duration}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10">
            Education & Certifications
          </h2>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-xl">
                Bachelor of Computer Applications (BCA)
              </h3>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <ul className="space-y-2 text-gray-600">
                <li>✓ React Developer Certification</li>
                <li>✓ Python Programming Certification</li>
                <li>✓ AWS Cloud Practitioner</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Courses Taught
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course}
                className="border rounded-xl p-6 hover:shadow-md transition"
              >
                <h3 className="font-semibold">{course}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Achievements
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 p-6 rounded-xl">
              2000+ Students Successfully Trained
            </div>

            <div className="bg-white/10 p-6 rounded-xl">
              500+ Placement Success Stories
            </div>

            <div className="bg-white/10 p-6 rounded-xl">
              50+ Real World Projects Mentored
            </div>

            <div className="bg-white/10 p-6 rounded-xl">
              Industry Speaker & Technical Mentor
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Student Testimonials
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="border rounded-xl p-6"
              >
                <p className="text-gray-600 mb-4">
                  "{testimonial.message}"
                </p>

                <h4 className="font-semibold">
                  {testimonial.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Connect With Me
          </h2>

          <p className="text-gray-600 mb-8">
            Feel free to reach out for training programs, workshops,
            mentorship, or collaboration opportunities.
          </p>

          <div className="space-y-3 text-lg">
            <p>Email: rahul@example.com</p>
            <p>Phone: +977 9768955609</p>
            <p>LinkedIn: linkedin.com/in/rahul</p>
            <p>GitHub: github.com/rahul</p>
          </div>
        </div>
      </section>
    </main>
  );
}