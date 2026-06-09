"use client";

import {
  Building2,
  BadgeCheck,
  Clock3,
  Ban,
  Search,
  Bell,
  Mail,
  Settings,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    title: "Total Employers",
    value: "1,245",
    icon: Building2,
    color: "text-blue-600",
  },
  {
    title: "Verified",
    value: "980",
    icon: BadgeCheck,
    color: "text-green-600",
  },
  {
    title: "Pending",
    value: "185",
    icon: Clock3,
    color: "text-orange-500",
  },
  {
    title: "Suspended",
    value: "80",
    icon: Ban,
    color: "text-red-500",
  },
];

const growthData = [
  { month: "Jan", employers: 50 },
  { month: "Feb", employers: 80 },
  { month: "Mar", employers: 65 },
  { month: "Apr", employers: 110 },
  { month: "May", employers: 95 },
  { month: "Jun", employers: 130 },
  { month: "Jul", employers: 120 },
];

const subscriptionData = [
  { name: "Premium", value: 60 },
  { name: "Basic", value: 30 },
  { name: "Free", value: 10 },
];

const COLORS = ["#2563EB", "#F97316", "#CBD5E1"];

export default function EmployersPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">
        {/* Sidebar */}
        {/* <aside className="w-64 bg-white min-h-screen border-r">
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
                  item === "Employers"
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "hover:bg-slate-100"
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </aside> */}

        {/* Main Content */}
        <div className="flex-1">
          {/* Topbar */}
          <div className="bg-white border-b p-4 flex justify-between items-center">
            <div className="relative w-96">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search employers..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-100 outline-none"
              />
            </div>

            <div className="flex items-center gap-4">
              <Bell size={20} />
              <Mail size={20} />
              <Settings size={20} />

              <div className="flex items-center gap-3">
                <img
                  src="/logos/admin.jpg"
                  alt="admin"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h4 className="font-semibold">Admin User</h4>
                  <p className="text-xs text-slate-500">
                    SUPER ADMIN
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Page */}
          <div className="p-6">
            <h1 className="text-4xl font-bold text-blue-700">
              Employers Management
            </h1>

            <p className="text-slate-500 mt-2">
              Manage all registered employers and companies
            </p>

            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6 mt-8">
              {stats.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 shadow-sm"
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

            {/* Employers Table */}
            <div className="bg-white rounded-2xl mt-8 p-6 shadow-sm">
              <div className="flex justify-between mb-6">
                <h2 className="font-bold text-xl">
                  Registered Employers
                </h2>

                <button className="bg-blue-700 text-white px-5 py-2 rounded-lg">
                  Add Employer
                </button>
              </div>

              <table className="w-full">
                <thead>
                  <tr className="border-b text-left">
                    <th className="py-3">Company</th>
                    <th>Industry</th>
                    <th>Location</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b">
                    <td className="py-4">
                      Everest Tech Ltd
                    </td>
                    <td>Software</td>
                    <td>Kathmandu</td>
                    <td className="text-green-600">
                      Verified
                    </td>
                  </tr>

                  <tr className="border-b">
                    <td className="py-4">
                      Nepal Pharma
                    </td>
                    <td>Healthcare</td>
                    <td>Butwal</td>
                    <td className="text-orange-500">
                      Pending
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4">
                      Global Bank Nepal
                    </td>
                    <td>Finance</td>
                    <td>Kathmandu</td>
                    <td className="text-red-500">
                      Suspended
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6 mt-8">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold mb-5">
                  Employer Growth
                </h3>

                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={growthData}>
                      <XAxis dataKey="month" />
                      <Bar
                        dataKey="employers"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold mb-5">
                  Subscription Distribution
                </h3>

                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={subscriptionData}
                        dataKey="value"
                        fill="#6366F1"
                        outerRadius={100}
                      >
                        {subscriptionData.map((_, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index]}
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2 mt-4">
                  {subscriptionData.map((item) => (
                    <div
                      key={item.name}
                      className="flex justify-between"
                    >
                      <span>{item.name}</span>
                      <span>{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Detail Panel */}
        <aside className="w-80 bg-white border-l p-6 hidden xl:block">
          <h2 className="font-bold text-xl">
            Company Details
          </h2>

          <div className="mt-8 text-center">
            <img
              src="/logos/company.jpg"
              alt="company"
              className="w-28 h-28 rounded-3xl mx-auto object-cover"
            />

            <h3 className="mt-4 font-bold">
              Everest Tech Ltd
            </h3>

            <p className="text-blue-600">
              Software Development
            </p>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-green-600 text-white py-2 rounded-lg">
                Verify
              </button>

              <button className="flex-1 border py-2 rounded-lg">
                Edit
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-3 text-sm">
            <p>Email: hr@everesttech.com</p>
            <p>Phone: +977-9800000000</p>
            <p>Location: Kathmandu</p>
            <p>Jobs Posted: 48</p>
            <p>Joined: Jan 12, 2024</p>
          </div>

          <button className="mt-10 w-full bg-red-600 text-white py-3 rounded-xl">
            Suspend Employer
          </button>
        </aside>
      </div>
    </div>
  );
}