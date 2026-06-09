"use client";

import {
  Wallet,
  TrendingUp,
  CheckCircle,
  Clock3,
  Search,
  Download,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    title: "Total Revenue",
    value: "₹ 2,45,000",
    icon: Wallet,
    color: "text-blue-600",
  },
  {
    title: "Monthly Revenue",
    value: "₹ 45,000",
    icon: TrendingUp,
    color: "text-green-600",
  },
  {
    title: "Successful Payments",
    value: "1,245",
    icon: CheckCircle,
    color: "text-emerald-600",
  },
  {
    title: "Pending Payments",
    value: "32",
    icon: Clock3,
    color: "text-orange-500",
  },
];

const revenueData = [
  { month: "Jan", revenue: 20000 },
  { month: "Feb", revenue: 30000 },
  { month: "Mar", revenue: 25000 },
  { month: "Apr", revenue: 45000 },
  { month: "May", revenue: 55000 },
  { month: "Jun", revenue: 70000 },
];

const sourceData = [
  { name: "Premium Plans", value: 60 },
  { name: "Featured Jobs", value: 25 },
  { name: "Ads", value: 15 },
];

const COLORS = [
  "#2563EB",
  "#F97316",
  "#10B981",
];

const payments = [
  {
    txn: "TXN001",
    company: "Tech Nepal",
    plan: "Premium",
    amount: "₹ 5,000",
    status: "Success",
    date: "08 Jun 2026",
  },
  {
    txn: "TXN002",
    company: "Leapfrog",
    plan: "Enterprise",
    amount: "₹ 15,000",
    status: "Pending",
    date: "07 Jun 2026",
  },
  {
    txn: "TXN003",
    company: "F1Soft",
    plan: "Premium",
    amount: "₹ 5,000",
    status: "Success",
    date: "06 Jun 2026",
  },
];

export default function PaymentsPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-blue-700">
            Payments & Revenue
          </h1>

          <p className="text-slate-500 mt-2">
            Monitor subscriptions, transactions and revenue
          </p>
        </div>

        <button className="bg-blue-700 text-white px-6 py-3 rounded-xl">
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl p-6 shadow-sm"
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

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
        <h3 className="text-xl font-bold mb-6">
          Revenue Analytics
        </h3>

        <div className="h-[350px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <AreaChart data={revenueData}>
              <XAxis dataKey="month" />
              <Area
                type="monotone"
                dataKey="revenue"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie + Methods */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-xl mb-4">
            Revenue Sources
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={sourceData}
                  dataKey="value"
                  fill="#14B8A6"
                  outerRadius={100}
                >
                  {sourceData.map(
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

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-xl mb-6">
            Payment Methods
          </h3>

          <div className="space-y-4">
            <div className="border rounded-xl p-4 flex justify-between">
              <span>eSewa</span>
              <span>48%</span>
            </div>

            <div className="border rounded-xl p-4 flex justify-between">
              <span>Khalti</span>
              <span>27%</span>
            </div>

            <div className="border rounded-xl p-4 flex justify-between">
              <span>Stripe</span>
              <span>18%</span>
            </div>

            <div className="border rounded-xl p-4 flex justify-between">
              <span>Bank Transfer</span>
              <span>7%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
        <div className="flex justify-between mb-6">
          <h3 className="text-xl font-bold">
            Recent Transactions
          </h3>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              placeholder="Search transaction..."
              className="pl-10 pr-4 py-2 border rounded-lg"
            />
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4">
                Transaction
              </th>
              <th>Company</th>
              <th>Plan</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Invoice</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((item) => (
              <tr
                key={item.txn}
                className="border-b"
              >
                <td className="p-4">{item.txn}</td>
                <td>{item.company}</td>
                <td>{item.plan}</td>
                <td>{item.amount}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      item.status === "Success"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td>{item.date}</td>

                <td>
                  <Download size={18} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Top Companies */}
      <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
        <h3 className="text-xl font-bold mb-6">
          Top Paying Companies
        </h3>

        <div className="space-y-4">
          <div className="flex justify-between border rounded-xl p-4">
            <span>Leapfrog Technology</span>
            <span>₹ 75,000</span>
          </div>

          <div className="flex justify-between border rounded-xl p-4">
            <span>F1Soft International</span>
            <span>₹ 60,000</span>
          </div>

          <div className="flex justify-between border rounded-xl p-4">
            <span>Tech Nepal</span>
            <span>₹ 45,000</span>
          </div>
        </div>
      </div>
    </div>
  );
}