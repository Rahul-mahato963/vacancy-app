"use client";

import {
  Tags,
  CheckCircle,
  Briefcase,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

const stats = [
  {
    title: "Total Categories",
    value: "24",
    icon: Tags,
    color: "text-blue-600",
  },
  {
    title: "Active Categories",
    value: "22",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Total Jobs",
    value: "1,245",
    icon: Briefcase,
    color: "text-purple-600",
  },
];

const categories = [
  {
    name: "IT & Software",
    description: "Software development and technology jobs",
    jobs: 245,
    status: "Active",
  },
  {
    name: "Banking & Finance",
    description: "Banking and financial sector opportunities",
    jobs: 120,
    status: "Active",
  },
  {
    name: "Marketing",
    description: "Digital marketing and advertising roles",
    jobs: 95,
    status: "Active",
  },
  {
    name: "Healthcare",
    description: "Medical and healthcare positions",
    jobs: 80,
    status: "Active",
  },
  {
    name: "Education",
    description: "Teaching and academic opportunities",
    jobs: 65,
    status: "Inactive",
  },
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-blue-700">
            Categories Management
          </h1>

          <p className="text-slate-500 mt-2">
            Manage job categories and classifications
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl">
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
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

      {/* Add Category Form */}
      <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
        <h2 className="text-xl font-bold mb-6">
          Create New Category
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Category Name"
            className="border rounded-xl p-3"
          />

          <select className="border rounded-xl p-3">
            <option>Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <textarea
            placeholder="Category Description"
            className="border rounded-xl p-3 md:col-span-2 h-32"
          />

          <button className="bg-green-600 text-white py-3 rounded-xl">
            Save Category
          </button>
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
            placeholder="Search category..."
            className="w-full pl-10 pr-4 py-3 border rounded-xl"
          />
        </div>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-2xl mt-8 shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold">
            All Categories
          </h2>
        </div>

        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left p-4">
                Category
              </th>
              <th>Description</th>
              <th>Jobs Count</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr
                key={category.name}
                className="border-t hover:bg-slate-50"
              >
                <td className="p-4 font-medium">
                  {category.name}
                </td>

                <td>{category.description}</td>

                <td>{category.jobs}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      category.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {category.status}
                  </span>
                </td>

                <td>
                  <div className="flex gap-3 justify-center">
                    <button>
                      <Eye size={18} />
                    </button>

                    <button>
                      <Pencil size={18} />
                    </button>

                    <button>
                      <Trash2
                        size={18}
                        className="text-red-500"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Top Categories */}
      <div className="bg-white rounded-2xl mt-8 p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-6">
          Top Categories by Jobs
        </h2>

        <div className="space-y-4">
          {categories.slice(0, 4).map((category) => (
            <div
              key={category.name}
              className="flex justify-between items-center border rounded-xl p-4"
            >
              <span className="font-medium">
                {category.name}
              </span>

              <span className="text-blue-600 font-semibold">
                {category.jobs} Jobs
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}