"use client";

import {
  FileText,
  CheckCircle,
  Clock3,
  XCircle,
  Search,
  Eye,
  Download,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    title: "Total Applications",
    value: "8,902",
    icon: FileText,
    color: "text-blue-600",
  },
  {
    title: "Shortlisted",
    value: "2,341",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Pending Review",
    value: "1,145",
    icon: Clock3,
    color: "text-orange-500",
  },
  {
    title: "Rejected",
    value: "5,416",
    icon: XCircle,
    color: "text-red-500",
  },
];

const applications = [
  {
    candidate: "Rahul Mahato",
    job: "React Developer",
    company: "Tech Nepal",
    date: "2025-06-08",
    status: "Shortlisted",
  },
  {
    candidate: "Sita Sharma",
    job: "UI/UX Designer",
    company: "F1Soft",
    date: "2025-06-07",
    status: "Pending",
  },
  {
    candidate: "Ram Thapa",
    job: "DevOps Engineer",
    company: "Leapfrog",
    date: "2025-06-05",
    status: "Rejected",
  },
];

const chartData = [
  { month: "Jan", applications: 500 },
  { month: "Feb", applications: 700 },
  { month: "Mar", applications: 650 },
  { month: "Apr", applications: 900 },
  { month: "May", applications: 1100 },
  { month: "Jun", applications: 1300 },
];

const statusData = [
  { name: "Shortlisted", value: 35 },
  { name: "Pending", value: 20 },
  { name: "Rejected", value: 45 },
];

const COLORS = [
  "#22C55E",
  "#F97316",
  "#EF4444",
];

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-blue-700">
          Applications Management
        </h1>

        <p className="text-slate-500 mt-2">
          Manage and review job applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-2xl shadow-sm"
          >
            <item.icon
              className={item.color}
              size={28}
            />

            <h3 className="mt-4 text-slate-500">
              {item.title}
            </h3>

            <p className="text-3xl font-bold mt-2">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-5 rounded-2xl mt-8 flex flex-wrap gap-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            placeholder="Search Candidate"
            className="pl-10 pr-4 py-2 border rounded-lg"
          />
        </div>

        <select className="border rounded-lg px-4 py-2">
          <option>All Jobs</option>
        </select>

        <select className="border rounded-lg px-4 py-2">
          <option>All Companies</option>
        </select>

        <select className="border rounded-lg px-4 py-2">
          <option>All Status</option>
        </select>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-2xl mt-6 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-4 text-left">
                Candidate
              </th>
              <th>Job</th>
              <th>Company</th>
              <th>Date</th>
              <th>Status</th>
              <th>Resume</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr
                key={app.candidate}
                className="border-t"
              >
                <td className="p-4">
                  {app.candidate}
                </td>

                <td>{app.job}</td>

                <td>{app.company}</td>

                <td>{app.date}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      app.status === "Shortlisted"
                        ? "bg-green-100 text-green-700"
                        : app.status === "Pending"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {app.status}
                  </span>
                </td>

                <td>
                  <div className="flex gap-3">
                    <Eye size={18} />
                    <Download size={18} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl">
          <h3 className="font-bold mb-4">
            Application Trends
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart data={chartData}>
                <XAxis dataKey="month" />
                <Bar
                  dataKey="applications"
                  fill="#F97316"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl">
          <h3 className="font-bold mb-4">
            Application Status
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  outerRadius={100}
                >
                  {statusData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Candidate Detail Drawer */}
      <div className="bg-white rounded-2xl p-6 mt-8">
        <h2 className="text-2xl font-bold">
          Candidate Details
        </h2>

        <div className="mt-6 space-y-3">
          <p>
            <strong>Name:</strong> Rahul Mahato
          </p>

          <p>
            <strong>Email:</strong>
            rahul@example.com
          </p>

          <p>
            <strong>Phone:</strong>
            +977-9800000000
          </p>

          <p>
            <strong>Applied For:</strong>
            React Developer
          </p>

          <p>
            <strong>Experience:</strong>
            2 Years
          </p>

          <p>
            <strong>Skills:</strong>
            React, Next.js, Node.js
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <button className="bg-green-600 text-white px-6 py-3 rounded-xl">
            Shortlist
          </button>

          <button className="bg-orange-500 text-white px-6 py-3 rounded-xl">
            Review Later
          </button>

          <button className="bg-red-600 text-white px-6 py-3 rounded-xl">
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}