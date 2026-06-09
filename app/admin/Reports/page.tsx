"use client";

import {
  Users,
  Building2,
  Briefcase,
  IndianRupee,
  Download,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  Tooltip,
} from "recharts";

const stats = [
  {
    title: "Total Users",
    value: "12,540",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Employers",
    value: "1,245",
    icon: Building2,
    color: "text-green-600",
  },
  {
    title: "Jobs Posted",
    value: "4,820",
    icon: Briefcase,
    color: "text-purple-600",
  },
  {
    title: "Revenue",
    value: "₹ 24,50,000",
    icon: IndianRupee,
    color: "text-orange-500",
  },
];

const userGrowth = [
  { month: "Jan", users: 1200 },
  { month: "Feb", users: 1800 },
  { month: "Mar", users: 2400 },
  { month: "Apr", users: 3000 },
  { month: "May", users: 4200 },
  { month: "Jun", users: 5200 },
];

const revenueData = [
  { month: "Jan", revenue: 20000 },
  { month: "Feb", revenue: 35000 },
  { month: "Mar", revenue: 30000 },
  { month: "Apr", revenue: 50000 },
  { month: "May", revenue: 65000 },
  { month: "Jun", revenue: 85000 },
];

const applicationsData = [
  { month: "Jan", applications: 500 },
  { month: "Feb", applications: 800 },
  { month: "Mar", applications: 1100 },
  { month: "Apr", applications: 1400 },
  { month: "May", applications: 1700 },
  { month: "Jun", applications: 2100 },
];

const categoryData = [
  { name: "IT", value: 40 },
  { name: "Finance", value: 20 },
  { name: "Marketing", value: 15 },
  { name: "Healthcare", value: 15 },
  { name: "Others", value: 10 },
];

const COLORS = [
  "#2563EB",
  "#10B981",
  "#F97316",
  "#8B5CF6",
  "#CBD5E1",
];

const companies = [
  {
    company: "Leapfrog Technology",
    jobs: 125,
  },
  {
    company: "F1Soft International",
    jobs: 118,
  },
  {
    company: "Tech Nepal",
    jobs: 95,
  },
  {
    company: "Daraz Nepal",
    jobs: 80,
  },
];

const categories = [
  {
    category: "IT & Software",
    jobs: 245,
  },
  {
    category: "Banking",
    jobs: 150,
  },
  {
    category: "Marketing",
    jobs: 110,
  },
  {
    category: "Healthcare",
    jobs: 90,
  },
];

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-blue-700">
            Reports & Analytics
          </h1>

          <p className="text-slate-500 mt-2">
            Platform insights, growth metrics and business reports
          </p>
        </div>

        <div className="flex gap-3">
          <button className="bg-green-600 text-white px-5 py-3 rounded-xl flex items-center gap-2">
            <Download size={18} />
            PDF
          </button>

          <button className="bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center gap-2">
            <Download size={18} />
            Excel
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-2xl shadow-sm"
          >
            <item.icon
              size={28}
              className={item.color}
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

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-xl mb-4">
            User Growth
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userGrowth}>
                <XAxis dataKey="month" />
                <Tooltip />
                <Bar dataKey="users" 
                  fill="#2563EB"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-xl mb-4">
            Revenue Growth
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <XAxis dataKey="month" />
                <Tooltip />
                <Area
                  type="monotone"
                 
                  dataKey="revenue"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-xl mb-4">
            Applications Growth
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={applicationsData}>
                <XAxis dataKey="month" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="applications"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-xl mb-4">
            Job Categories Distribution
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                   fill="#2563EB"
                  outerRadius={100}
                >
                  {categoryData.map((_, index) => (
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

      {/* Tables */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        {/* Top Companies */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold mb-5">
            Top Companies
          </h3>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3">
                  Company
                </th>
                <th>Jobs Posted</th>
              </tr>
            </thead>

            <tbody>
              {companies.map((item) => (
                <tr
                  key={item.company}
                  className="border-b"
                >
                  <td className="p-3">
                    {item.company}
                  </td>

                  <td>{item.jobs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Categories */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold mb-5">
            Top Categories
          </h3>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3">
                  Category
                </th>
                <th>Jobs</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((item) => (
                <tr
                  key={item.category}
                  className="border-b"
                >
                  <td className="p-3">
                    {item.category}
                  </td>

                  <td>{item.jobs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}