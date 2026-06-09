import { Bell, Mail, Moon } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Topbar() {
  return (
    <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
      <Input
        placeholder="Search anything..."
        className="max-w-md"
      />

      <div className="flex items-center gap-5">
        <Mail size={20} />
        <Bell size={20} />
        <Moon size={20} />

        <div className="flex items-center gap-3">
          <img
            src="/logos/admin.jpg"
            className="h-10 w-10 rounded-full"
          />
          <div>
            <h4 className="font-semibold">
              Admin
            </h4>

            <p className="text-xs text-slate-500">
              Super Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}