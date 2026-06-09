// import StatCard from "../componets/admin/StatCard";
// import AnalyticsChart from "../componets/admin/AnalyticsChart"; 
// import RecentJobsTable from "../componets/admin/RecentJobsTable"; 
// import { stats } from "../data/admin";


// export default function AdminDashboard() {
//   return (
//     <div className="space-y-6">
//       <div className="grid md:grid-cols-4 gap-6">
//         {stats.map((item) => (
//           <StatCard
//             key={item.title}
//             {...item}
//           />
//         ))}
//       </div>
      

//       <AnalyticsChart />

//       <RecentJobsTable />
//     </div>
//   );
// }



"use client";

import {
  Users,
  Building2,
  Briefcase,
  IndianRupee,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    title: "Users",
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
    title: "Jobs",
    value: "4,820",
    icon: Briefcase,
    color: "text-purple-600",
  },
  {
    title: "Revenue",
    value: "₹24.5L",
    icon: IndianRupee,
    color: "text-orange-500",
  },
];

const userData = [
  { month: "Jan", users: 1200 },
  { month: "Feb", users: 1800 },
  { month: "Mar", users: 2500 },
  { month: "Apr", users: 3200 },
  { month: "May", users: 4200 },
  { month: "Jun", users: 5200 },
];

const applicationData = [
  { month: "Jan", applications: 400 },
  { month: "Feb", applications: 700 },
  { month: "Mar", applications: 900 },
  { month: "Apr", applications: 1300 },
  { month: "May", applications: 1800 },
  { month: "Jun", applications: 2200 },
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
  "#8B5CF6",
  "#F97316",
  "#14B8A6",
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-blue-700">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back Admin 👋
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl p-6 shadow-sm"
          >
            <item.icon
              size={32}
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

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        {/* User Growth */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-4">
            User Growth
          </h2>

          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <Tooltip />

                <Bar
                  dataKey="users"
                  fill="#2563EB"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Applications */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-4">
            Applications Trend
          </h2>

          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={applicationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="applications"
                  stroke="#F97316"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        {/* Category Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-4">
            Jobs By Category
          </h2>

          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  outerRadius={100}
                  label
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

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6">
            Recent Activities
          </h2>

          <div className="space-y-4">
            <div className="border rounded-xl p-4 hover:bg-slate-50">
              🎉 New employer registered
            </div>

            <div className="border rounded-xl p-4 hover:bg-slate-50">
              💳 Premium subscription purchased
            </div>

            <div className="border rounded-xl p-4 hover:bg-slate-50">
              💼 New job posted
            </div>

            <div className="border rounded-xl p-4 hover:bg-slate-50">
              📄 25 new applications received
            </div>

            <div className="border rounded-xl p-4 hover:bg-slate-50">
              📈 Revenue increased by 12%
            </div>
          </div>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
        <h2 className="text-xl font-bold mb-6">
          Recent Jobs
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4">Job Title</th>
              <th>Company</th>
              <th>Applications</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-4">React Developer</td>
              <td>Tech Nepal</td>
              <td>52</td>
              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Active
                </span>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-4">UI/UX Designer</td>
              <td>Leapfrog</td>
              <td>31</td>
              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Active
                </span>
              </td>
            </tr>

            <tr>
              <td className="p-4">DevOps Engineer</td>
              <td>F1Soft</td>
              <td>45</td>
              <td>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                  Pending
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}