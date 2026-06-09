"use client";

import {
  Users,
  UserCheck,
  UserPlus,
  UserX,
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
    title: "Total Users",
    value: "42,891",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Active Users",
    value: "38,120",
    icon: UserCheck,
    color: "text-purple-600",
  },
  {
    title: "New Users",
    value: "+1,245",
    icon: UserPlus,
    color: "text-orange-500",
  },
  {
    title: "Suspended Users",
    value: "156",
    icon: UserX,
    color: "text-red-500",
  },
];

const chartData = [
  { month: "Jan", users: 30 },
  { month: "Feb", users: 45 },
  { month: "Mar", users: 35 },
  { month: "Apr", users: 60 },
  { month: "May", users: 50 },
  { month: "Jun", users: 75 },
  { month: "Jul", users: 65 },
];

const pieData = [
  { name: "Job Seekers", value: 72 },
  { name: "Employers", value: 23 },
  { name: "Others", value: 5 },
];

const COLORS = ["#1D4ED8", "#F97316", "#CBD5E1"];

export default function UsersPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">
        {/* Sidebar */}
        {/* <aside className="w-64 bg-white min-h-screen border-r">
          <div className="p-6">
            <h2 className="text-xl font-bold text-blue-700">
              Vacancy In Nepal
            </h2>
            <p className="text-sm text-slate-500 mt-1">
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
                  item === "Users"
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
          <div className="bg-white border-b p-4 flex justify-between items-center">
            <div className="relative w-96">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search..."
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
                  className="h-10 w-10 rounded-full"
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

          {/* Content */}
          <div className="p-6">
            <h1 className="text-4xl font-bold text-blue-700">
              Users Management
            </h1>

            <p className="text-slate-500 mt-2">
              Manage all registered users across the platform
            </p>

            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6 mt-8">
              {stats.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 shadow-sm"
                >
                  <item.icon
                    className={`${item.color}`}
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

            {/* User Table */}
            <div className="bg-white rounded-2xl mt-8 p-6 shadow-sm">
              <div className="flex justify-between mb-6">
                <h2 className="font-bold text-xl">
                  Registered Users
                </h2>

                <button className="bg-blue-700 text-white px-5 py-2 rounded-lg">
                  Add User
                </button>
              </div>

              <table className="w-full">
                <thead>
                  <tr className="border-b text-left">
                    <th className="py-3">User</th>
                    <th>Type</th>
                    <th>Location</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b">
                    <td className="py-4">
                      Pratima Shrestha
                    </td>
                    <td>Job Seeker</td>
                    <td>Kathmandu</td>
                    <td className="text-green-600">
                      Active
                    </td>
                  </tr>

                  <tr className="border-b">
                    <td className="py-4">
                      Binod Chaudhary
                    </td>
                    <td>Employer</td>
                    <td>Lalitpur</td>
                    <td className="text-orange-500">
                      Pending
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4">
                      Rajesh Hamal
                    </td>
                    <td>Job Seeker</td>
                    <td>Pokhara</td>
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
                  User Registration Growth
                </h3>

                <div className="h-[300px]">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <BarChart data={chartData}>
                      <XAxis dataKey="month" />
                      <Bar
                        dataKey="users"
                          fill="#10B981"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold mb-5">
                  User Distribution
                </h3>

                <div className="h-[300px]">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        outerRadius={100}
                      >
                        {pieData.map((_, index) => (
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
                  {pieData.map((item) => (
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

        {/* Right Profile Drawer */}
        <aside className="w-80 bg-white border-l p-6 hidden xl:block">
          <h2 className="font-bold text-xl">
            User Profile Detail
          </h2>

          <div className="mt-8 text-center">
            <img
              src="/logos/user.jpg"
              className="w-28 h-28 rounded-3xl mx-auto object-cover"
              alt=""
            />

            <h3 className="mt-4 font-bold">
              Pratima Shrestha
            </h3>

            <p className="text-blue-600">
              Senior Product Designer
            </p>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-blue-700 text-white py-2 rounded-lg">
                Message
              </button>

              <button className="flex-1 border py-2 rounded-lg">
                Edit
              </button>
            </div>
          </div>

          <div className="mt-8">
            <h4 className="font-semibold mb-4">
              Personal Information
            </h4>

            <div className="space-y-3 text-sm">
              <p>Email: pratima@example.com</p>
              <p>Phone: +977-9841234567</p>
              <p>Location: Kathmandu</p>
              <p>Joined: Oct 12, 2023</p>
            </div>
          </div>

          <button className="mt-10 w-full bg-red-600 text-white py-3 rounded-xl">
            Suspend User Account
          </button>
        </aside>
      </div>
    </div>
  );
}