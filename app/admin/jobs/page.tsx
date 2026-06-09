"use client";

import {
  Briefcase,
  CheckCircle,
  Clock3,
  XCircle,
  Search,
  Bell,
  Mail,
  Settings,
  Eye,
  Pencil,
  Trash2,
  Star,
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
    title: "Total Jobs",
    value: "1,245",
    icon: Briefcase,
    color: "text-blue-600",
  },
  {
    title: "Active Jobs",
    value: "986",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Pending Review",
    value: "124",
    icon: Clock3,
    color: "text-orange-500",
  },
  {
    title: "Expired Jobs",
    value: "135",
    icon: XCircle,
    color: "text-red-500",
  },
];

const jobs = [
  {
    title: "Senior React Developer",
    company: "Tech Nepal",
    category: "IT",
    location: "Kathmandu",
    salary: "Rs. 120K",
    applications: 127,
    status: "Active",
  },
  {
    title: "UI/UX Designer",
    company: "F1Soft",
    category: "Design",
    location: "Lalitpur",
    salary: "Rs. 90K",
    applications: 75,
    status: "Pending",
  },
  {
    title: "DevOps Engineer",
    company: "Leapfrog",
    category: "IT",
    location: "Kathmandu",
    salary: "Rs. 150K",
    applications: 98,
    status: "Active",
  },
];

const chartData = [
  { month: "Jan", jobs: 30 },
  { month: "Feb", jobs: 55 },
  { month: "Mar", jobs: 45 },
  { month: "Apr", jobs: 75 },
  { month: "May", jobs: 65 },
  { month: "Jun", jobs: 95 },
  { month: "Jul", jobs: 85 },
];

const categoryData = [
  { name: "IT", value: 45 },
  { name: "Marketing", value: 25 },
  { name: "Finance", value: 15 },
  { name: "Others", value: 15 },
];

const COLORS = [
  "#2563EB",
  "#F97316",
  "#22C55E",
  "#CBD5E1",
];

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">
        {/* Sidebar */}
        {/* <aside className="w-64 bg-white border-r min-h-screen">
          <div className="p-6">
            <h2 className="text-xl font-bold text-blue-700">
              Vacancy In Nepal
            </h2>
            <p className="text-sm text-slate-500">
              Admin Dashboard
            </p>
          </div>

          <nav className="px-4 space-y-2">
            {[
              "Dashboard",
              "Users",
              "Employers",
              "Job Listings",
              "Applications",
              "Companies",
              "Categories",
              "Payments",
              "Reports",
              "Settings",
            ].map((item) => (
              <div
                key={item}
                className={`px-4 py-3 rounded-lg cursor-pointer ${
                  item === "Job Listings"
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "hover:bg-slate-100"
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </aside> */}

        {/* Main */}
        <div className="flex-1">
          {/* Topbar */}
          <div className="bg-white border-b p-4 flex justify-between">
            <div className="relative w-96">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                placeholder="Search jobs..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 rounded-full outline-none"
              />
            </div>

            <div className="flex items-center gap-4">
              <Bell size={20} />
              <Mail size={20} />
              <Settings size={20} />

              <div className="flex items-center gap-3">
                <img
                  src="/logos/admin.jpg"
                  className="w-10 h-10 rounded-full"
                  alt=""
                />

                <div>
                  <h4 className="font-semibold">
                    Admin User
                  </h4>

                  <p className="text-xs text-slate-500">
                    SUPER ADMIN
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Page */}
          <div className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold text-blue-700">
                  Jobs Management
                </h1>

                <p className="text-slate-500 mt-2">
                  Manage all job listings
                </p>
              </div>

              <button className="bg-blue-700 text-white px-6 py-3 rounded-xl">
                + Post New Job
              </button>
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

                  <h3 className="text-slate-500 mt-4">
                    {item.title}
                  </h3>

                  <p className="text-3xl font-bold mt-2">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl p-5 mt-8 shadow-sm flex flex-wrap gap-4">
              <input
                placeholder="Search Job Title"
                className="border rounded-lg px-4 py-2"
              />

              <select className="border rounded-lg px-4 py-2">
                <option>All Categories</option>
              </select>

              <select className="border rounded-lg px-4 py-2">
                <option>All Locations</option>
              </select>

              <select className="border rounded-lg px-4 py-2">
                <option>All Status</option>
              </select>
            </div>

            {/* Jobs Table */}
            <div className="bg-white rounded-2xl mt-6 shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="p-4 text-left">
                      Job Title
                    </th>
                    <th>Company</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Applications</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {jobs.map((job) => (
                    <tr
                      key={job.title}
                      className="border-t"
                    >
                      <td className="p-4">
                        {job.title}
                      </td>

                      <td>{job.company}</td>

                      <td>{job.category}</td>

                      <td>{job.location}</td>

                      <td>{job.applications}</td>

                      <td>
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            job.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {job.status}
                        </span>
                      </td>

                      <td>
                        <div className="flex gap-3">
                          <Eye size={18} />
                          <Pencil size={18} />
                          <Star size={18} />
                          <Trash2 size={18} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold mb-4">
                  Job Posting Trend
                </h3>

                <div className="h-[300px]">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <BarChart data={chartData}>
                      <XAxis dataKey="month" />
                      <Bar
                        dataKey="jobs"
                        fill="#8B5CF6"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold mb-4">
                  Jobs By Category
                </h3>

                <div className="h-[300px]">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <PieChart>
                      <Pie
                        data={categoryData}
                        dataKey="value"
                        outerRadius={100}
                      >
                        {categoryData.map(
                          (_, index) => (
                            <Cell
                              key={index}
                              fill={COLORS[index]}
                            />
                          )
                        )}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Drawer */}
        <aside className="w-96 bg-white border-l p-6 hidden xl:block">
          <h2 className="text-xl font-bold">
            Job Details
          </h2>

          <div className="mt-6">
            <h3 className="text-2xl font-bold">
              Senior React Developer
            </h3>

            <p className="text-blue-600 mt-2">
              Tech Nepal Pvt Ltd
            </p>
          </div>

          <div className="mt-8 space-y-3 text-sm">
            <p>Salary: Rs. 80K - 120K</p>
            <p>Location: Kathmandu</p>
            <p>Category: IT & Software</p>
            <p>Type: Full Time</p>
            <p>Applications: 127</p>
            <p>Views: 2,890</p>
          </div>

          <div className="mt-8">
            <h4 className="font-semibold mb-3">
              Required Skills
            </h4>

            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "Node.js",
                "TypeScript",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 mt-10">
            <button className="w-full bg-green-600 text-white py-3 rounded-xl">
              Approve Job
            </button>

            <button className="w-full bg-blue-600 text-white py-3 rounded-xl">
              Feature Job
            </button>

            <button className="w-full bg-orange-500 text-white py-3 rounded-xl">
              Edit Job
            </button>

            <button className="w-full bg-red-600 text-white py-3 rounded-xl">
              Delete Job
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}