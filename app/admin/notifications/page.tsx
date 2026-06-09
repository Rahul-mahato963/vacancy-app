"use client";

import {
  Bell,
  Briefcase,
  Building2,
  CreditCard,
  AlertTriangle,
  Mail,
  CheckCircle,
  Search,
} from "lucide-react";

const notifications = [
  {
    title: "New Job Application",
    message:
      "Rahul Mahato applied for Senior React Developer.",
    time: "2 min ago",
    icon: Briefcase,
    color: "bg-blue-100 text-blue-600",
    unread: true,
  },
  {
    title: "Employer Registration",
    message:
      "Tech Nepal Pvt Ltd created a new employer account.",
    time: "15 min ago",
    icon: Building2,
    color: "bg-green-100 text-green-600",
    unread: true,
  },
  {
    title: "Payment Received",
    message:
      "Premium subscription payment received from F1Soft.",
    time: "1 hour ago",
    icon: CreditCard,
    color: "bg-purple-100 text-purple-600",
    unread: false,
  },
  {
    title: "Job Approval Required",
    message:
      "New job posting is waiting for admin approval.",
    time: "3 hours ago",
    icon: AlertTriangle,
    color: "bg-orange-100 text-orange-600",
    unread: true,
  },
  {
    title: "Email Campaign Sent",
    message:
      "Monthly newsletter successfully delivered.",
    time: "Yesterday",
    icon: Mail,
    color: "bg-sky-100 text-sky-600",
    unread: false,
  },
];

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-blue-700">
            Notifications Center
          </h1>

          <p className="text-slate-500 mt-2">
            Manage platform notifications and alerts
          </p>
        </div>

        <button className="bg-blue-700 text-white px-6 py-3 rounded-xl">
          Mark All Read
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <Bell className="text-blue-600" size={28} />
          <h3 className="text-slate-500 mt-4">
            Total Notifications
          </h3>
          <p className="text-3xl font-bold mt-2">
            1,245
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <AlertTriangle
            className="text-orange-500"
            size={28}
          />
          <h3 className="text-slate-500 mt-4">
            Pending Alerts
          </h3>
          <p className="text-3xl font-bold mt-2">
            124
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <CheckCircle
            className="text-green-600"
            size={28}
          />
          <h3 className="text-slate-500 mt-4">
            Resolved
          </h3>
          <p className="text-3xl font-bold mt-2">
            985
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <Mail
            className="text-purple-600"
            size={28}
          />
          <h3 className="text-slate-500 mt-4">
            Email Sent
          </h3>
          <p className="text-3xl font-bold mt-2">
            5,432
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-5 mt-8 shadow-sm">
        <div className="relative max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search notifications..."
            className="w-full pl-10 pr-4 py-3 border rounded-xl outline-none"
          />
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl mt-8 shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold">
            Recent Notifications
          </h2>
        </div>

        <div>
          {notifications.map((item, index) => (
            <div
              key={index}
              className={`p-6 border-b hover:bg-slate-50 transition ${
                item.unread
                  ? "bg-blue-50"
                  : "bg-white"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-xl ${item.color}`}
                >
                  <item.icon size={22} />
                </div>

                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-lg">
                      {item.title}
                    </h3>

                    <span className="text-sm text-slate-500">
                      {item.time}
                    </span>
                  </div>

                  <p className="text-slate-600 mt-1">
                    {item.message}
                  </p>
                </div>

                {item.unread && (
                  <div className="w-3 h-3 rounded-full bg-blue-600 mt-2"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-2xl mt-8 p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-6">
          Notification Preferences
        </h2>

        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <span>New Job Applications</span>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center">
            <span>Employer Registrations</span>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center">
            <span>Payment Notifications</span>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center">
            <span>Marketing Emails</span>
            <input type="checkbox" />
          </div>

          <div className="flex justify-between items-center">
            <span>System Alerts</span>
            <input type="checkbox" defaultChecked />
          </div>
        </div>
      </div>
    </div>
  );
}