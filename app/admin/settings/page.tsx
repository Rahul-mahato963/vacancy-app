"use client";

import {
  Settings,
  Globe,
  CreditCard,
  Mail,
  Shield,
  User,
  Save,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-blue-700">
          Settings
        </h1>

        <p className="text-slate-500 mt-2">
          Manage platform configuration and preferences
        </p>
      </div>

      {/* General Settings */}
      <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Globe className="text-blue-600" />
          <h2 className="text-xl font-bold">
            General Settings
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Website Name"
            defaultValue="Vacancy In Nepal"
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Website URL"
            defaultValue="https://vacancyinnepal.com"
            className="border p-3 rounded-xl"
          />

          <input
            type="email"
            placeholder="Support Email"
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Contact Number"
            className="border p-3 rounded-xl"
          />
        </div>
      </div>

      {/* Platform Settings */}
      <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Settings className="text-green-600" />
          <h2 className="text-xl font-bold">
            Platform Settings
          </h2>
        </div>

        <div className="space-y-5">
          <div className="flex justify-between">
            <span>Enable Job Posting</span>
            <input
              type="checkbox"
              defaultChecked
            />
          </div>

          <div className="flex justify-between">
            <span>Require Job Approval</span>
            <input
              type="checkbox"
              defaultChecked
            />
          </div>

          <div className="flex justify-between">
            <span>Allow Employer Registration</span>
            <input
              type="checkbox"
              defaultChecked
            />
          </div>

          <div className="flex justify-between">
            <span>Enable Featured Jobs</span>
            <input
              type="checkbox"
              defaultChecked
            />
          </div>
        </div>
      </div>

      {/* Payment Settings */}
      <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <CreditCard className="text-purple-600" />
          <h2 className="text-xl font-bold">
            Payment Settings
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <input
            placeholder="eSewa Merchant ID"
            className="border p-3 rounded-xl"
          />

          <input
            placeholder="Khalti Public Key"
            className="border p-3 rounded-xl"
          />

          <input
            placeholder="Stripe Public Key"
            className="border p-3 rounded-xl"
          />

          <input
            placeholder="Premium Plan Price"
            defaultValue="5000"
            className="border p-3 rounded-xl"
          />
        </div>
      </div>

      {/* Email Settings */}
      <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Mail className="text-orange-600" />
          <h2 className="text-xl font-bold">
            Email Settings
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <input
            placeholder="SMTP Host"
            className="border p-3 rounded-xl"
          />

          <input
            placeholder="SMTP Port"
            className="border p-3 rounded-xl"
          />

          <input
            placeholder="SMTP Username"
            className="border p-3 rounded-xl"
          />

          <input
            type="password"
            placeholder="SMTP Password"
            className="border p-3 rounded-xl"
          />
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="text-red-600" />
          <h2 className="text-xl font-bold">
            Security Settings
          </h2>
        </div>

        <div className="space-y-5">
          <div className="flex justify-between">
            <span>Enable Two Factor Authentication</span>
            <input type="checkbox" />
          </div>

          <div className="flex justify-between">
            <span>Force Strong Passwords</span>
            <input
              type="checkbox"
              defaultChecked
            />
          </div>

          <div className="flex justify-between">
            <span>Enable Login Alerts</span>
            <input
              type="checkbox"
              defaultChecked
            />
          </div>
        </div>
      </div>

      {/* Admin Profile */}
      <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <User className="text-blue-600" />
          <h2 className="text-xl font-bold">
            Admin Profile
          </h2>
        </div>

        <div className="flex items-center gap-6">
          <img
            src="/logos/admin.jpg"
            alt="admin"
            className="w-24 h-24 rounded-full object-cover"
          />

          <div className="grid md:grid-cols-2 gap-4 flex-1">
            <input
              placeholder="Full Name"
              defaultValue="Admin User"
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Email"
              defaultValue="admin@vacancyinnepal.com"
              className="border p-3 rounded-xl"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-end">
        <button className="flex items-center gap-2 bg-blue-700 text-white px-8 py-3 rounded-xl">
          <Save size={18} />
          Save Settings
        </button>
      </div>
    </div>
  );
}