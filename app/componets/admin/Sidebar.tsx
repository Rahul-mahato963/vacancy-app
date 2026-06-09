"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Building2,
  FolderKanban,
  CreditCard,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

const menu = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
  { icon: Users, label: "Users", href: "/admin/users" },
  { icon: Building2, label: "Employers", href: "/admin/employers" },
  { icon: Briefcase, label: "Jobs", href: "/admin/jobs" },
  { icon: FolderKanban, label: "Applications", href: "/admin/applications" },
  { icon: FolderKanban, label: "Categories", href: "/admin/Categories" },
  { icon: CreditCard, label: "Payments", href: "/admin/payments" },
  { icon: Bell, label: "Notifications", href: "/admin/notifications" },
  { icon: Bell, label: "Reports", href: "/admin/Reports" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white">
      <div className="p-6">
        <h1 className="font-bold text-xl">
          Vacancy In Nepal
        </h1>
      </div>

      <nav className="space-y-1 px-4">
        {menu.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-100"
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-5 px-4">
        <button className="flex items-center gap-3 text-red-500">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}