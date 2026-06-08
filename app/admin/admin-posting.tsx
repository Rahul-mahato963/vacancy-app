"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import type { JobInput, JobPost, JobStatus } from "@/lib/job-types";

const emptyJob: JobInput = {
  title: "Senior React Developer",
  company: "VacancyHub Pvt. Ltd.",
  category: "Information Technology",
  location: "Kathmandu",
  workMode: "Hybrid",
  jobType: "Full time",
  deadline: "2026-06-15",
  salary: "NPR 80,000 - 120,000",
  openings: "2",
  description:
    "Build polished web interfaces, collaborate with product teams, and ship reliable features for job seekers and recruiters.",
  requirements:
    "React, TypeScript, responsive UI skills, API integration experience, and good communication.",
  status: "Published",
};

const categories = [
  "Information Technology",
  "Banking & Finance",
  "Sales & Marketing",
  "NGO / INGO",
  "Hospitality",
  "Education",
  "Human Resources",
];

const locations = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
  "Chitwan",
  "Biratnagar",
  "Remote",
];

function fieldClass() {
  return "h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#0869a8] focus:ring-2 focus:ring-sky-100";
}

function areaClass() {
  return "w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm outline-none focus:border-[#0869a8] focus:ring-2 focus:ring-sky-100";
}

function formFromJob(job: JobPost): JobInput {
  return {
    title: job.title,
    company: job.company,
    category: job.category,
    location: job.location,
    workMode: job.workMode,
    jobType: job.jobType,
    deadline: job.deadline,
    salary: job.salary,
    openings: job.openings,
    description: job.description,
    requirements: job.requirements,
    status: job.status,
  };
}

function initials(company: string) {
  const letters = company
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return letters || "VH";
}

export default function AdminPosting({
  initialJobs,
}: {
  initialJobs: JobPost[];
}) {
  const [form, setForm] = useState<JobInput>(emptyJob);
  const [jobs, setJobs] = useState<JobPost[]>(initialJobs);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("Jobs loaded from backend.");

  const publishedCount = useMemo(
    () => jobs.filter((job) => job.status === "Published").length,
    [jobs],
  );

  async function loadJobs() {
    setIsLoading(true);

    try {
      const response = await fetch("/api/jobs", { cache: "no-store" });

      if (!response.ok) {
        throw new Error("Could not load jobs.");
      }

      const data = (await response.json()) as { jobs: JobPost[] };
      setJobs(data.jobs);
      setMessage("Jobs loaded from backend.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not load jobs.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleChange(
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(emptyJob);
    setEditingId(null);
    setMessage("Ready to create a new vacancy.");
  }

  async function saveJob(status: JobStatus) {
    setIsSaving(true);

    try {
      const payload = { ...form, status };
      const response = await fetch(
        editingId ? `/api/jobs/${editingId}` : "/api/jobs",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = (await response.json()) as {
        job?: JobPost;
        error?: string;
      };

      if (!response.ok || !data.job) {
        throw new Error(data.error ?? "Could not save job.");
      }

      setJobs((current) => {
        if (!editingId) {
          return [data.job as JobPost, ...current];
        }

        return current.map((job) => (job.id === editingId ? data.job! : job));
      });
      setMessage(
        editingId
          ? "Job updated in backend."
          : status === "Published"
            ? "Job published through backend."
            : "Draft saved through backend.",
      );
      setForm(emptyJob);
      setEditingId(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save job.");
    } finally {
      setIsSaving(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void saveJob("Published");
  }

  function editJob(job: JobPost) {
    setForm(formFromJob(job));
    setEditingId(job.id);
    setMessage(`Editing ${job.title}.`);
    document.getElementById("post-job")?.scrollIntoView({ behavior: "smooth" });
  }

  async function removeJob(id: string) {
    setIsSaving(true);

    try {
      const response = await fetch(`/api/jobs/${id}`, { method: "DELETE" });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "Could not delete job.");
      }

      setJobs((current) => current.filter((job) => job.id !== id));
      if (editingId === id) {
        resetForm();
      }
      setMessage("Job deleted from backend.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not delete job.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f8fb] text-slate-900">
      <header className="bg-[#0869a8] text-white">
        <nav className="fixed top-0 left-0 w-full bg-black flex max-w-9xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8 z-50">        
          <Link href="/" className="inline-flex flex-col leading-none">
            <span className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
              VacancyHub.com
            </span>
            <span className="mt-1 text-xs text-sky-100">
              Recruiter dashboard
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-sky-50"
            >
              View jobs
            </Link>
            <a
              href="#post-job"
              className="rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
            >
              Post job
            </a>
          </div>
        </nav>

        <section className="mx-auto mt-22 grid max-w-7xl gap-6 px-5 pb-10 pt-8 lg:grid-cols-[1fr_360px] lg:px-8">
          <div className="max-w-[18rem] sm:max-w-none">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">
              Admin page
            </p>
            <h1 className="mt-3 max-w-3xl text-2xl font-bold leading-tight sm:text-5xl">
              Post vacancies and manage recruiter jobs.
            </h1>
            <p className="mt-4 max-w-[18rem] leading-7 text-sky-50 sm:max-w-2xl">
              Create, edit, delete, and publish jobs through Next.js backend
              API routes. Job records are stored in the project data file.
            </p>
          </div>
          <div className="grid max-w-[18rem] gap-3 rounded-lg bg-white/10 p-4 backdrop-blur sm:max-w-none">
            <div className="rounded-md bg-white px-4 py-3 text-slate-900">
              <p className="text-sm font-semibold text-slate-500">
                Published jobs
              </p>
              <p className="mt-1 text-3xl font-bold text-[#0869a8]">
                {publishedCount}
              </p>
            </div>
            <div className="rounded-md bg-white px-4 py-3 text-slate-900">
              <p className="text-sm font-semibold text-slate-500">
                Drafts and posts
              </p>
              <p className="mt-1 text-3xl font-bold text-orange-600">
                {jobs.length}
              </p>
            </div>
          </div>
        </section>
      </header>

      <section
        id="post-job"
        className="mr-auto grid w-full max-w-[22rem] gap-7 px-5 py-8 sm:mx-auto sm:max-w-7xl lg:grid-cols-[1.2fr_0.8fr] lg:px-8"
      >
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-5 border-b border-slate-200 pb-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h2 className="text-xl font-bold uppercase text-[#0869a8]">
                  {editingId ? "Edit Job Post" : "Create Job Post"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">{message}</p>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                New post
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Job title
              </span>
              <input
                required
                name="title"
                value={form.title}
                onChange={handleChange}
                className={fieldClass()}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Company name
              </span>
              <input
                required
                name="company"
                value={form.company}
                onChange={handleChange}
                className={fieldClass()}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Category
              </span>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={fieldClass()}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Location
              </span>
              <select
                name="location"
                value={form.location}
                onChange={handleChange}
                className={fieldClass()}
              >
                {locations.map((location) => (
                  <option key={location}>{location}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Work mode
              </span>
              <select
                name="workMode"
                value={form.workMode}
                onChange={handleChange}
                className={fieldClass()}
              >
                <option>On site</option>
                <option>Hybrid</option>
                <option>Remote</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Job type
              </span>
              <select
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
                className={fieldClass()}
              >
                <option>Full time</option>
                <option>Part time</option>
                <option>Contract</option>
                <option>Internship</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Deadline
              </span>
              <input
                required
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                className={fieldClass()}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Salary range
              </span>
              <input
                name="salary"
                value={form.salary}
                onChange={handleChange}
                className={fieldClass()}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Number of openings
              </span>
              <input
                required
                min="1"
                type="number"
                name="openings"
                value={form.openings}
                onChange={handleChange}
                className={fieldClass()}
              />
            </label>
          </div>

          <label className="mt-4 block space-y-2">
            <span className="text-sm font-semibold text-slate-700">
              Job description
            </span>
            <textarea
              required
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              className={areaClass()}
            />
          </label>

          <label className="mt-4 block space-y-2">
            <span className="text-sm font-semibold text-slate-700">
              Requirements
            </span>
            <textarea
              required
              name="requirements"
              value={form.requirements}
              onChange={handleChange}
              rows={4}
              className={areaClass()}
            />
          </label>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-md bg-[#0869a8] px-5 py-3 font-semibold text-white hover:bg-[#075d96] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {editingId ? "Update and publish" : "Publish job"}
            </button>
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void saveJob("Draft")}
              className="rounded-md border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Save draft
            </button>
          </div>
        </form>

        <aside className="space-y-5">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold uppercase text-[#0869a8]">
              Live Preview
            </h2>
            <article className="mt-4 rounded-md border border-slate-200 p-4">
              <div className="flex gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-sky-100 text-lg font-extrabold text-sky-700">
                  {initials(form.company)}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold text-blue-700">
                    {form.title}
                  </h3>
                  <p className="mt-1 truncate text-sm font-medium text-slate-700">
                    {form.company}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    {form.location} - {form.workMode}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded bg-slate-100 px-2 py-1 text-slate-600">
                  {form.jobType}
                </span>
                <span className="rounded bg-orange-50 px-2 py-1 text-orange-700">
                  Deadline {form.deadline}
                </span>
              </div>
            </article>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold uppercase text-[#0869a8]">
                Active Posts
              </h2>
              <button
                type="button"
                onClick={() => void loadJobs()}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Refresh
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {isLoading ? (
                <p className="rounded-md border border-slate-200 p-4 text-sm text-slate-500">
                  Loading backend jobs...
                </p>
              ) : null}

              {!isLoading && jobs.length === 0 ? (
                <p className="rounded-md border border-slate-200 p-4 text-sm text-slate-500">
                  No jobs yet. Publish the first vacancy from the form.
                </p>
              ) : null}

              {jobs.map((job) => (
                <article
                  key={job.id}
                  className="rounded-md border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-blue-700">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {job.company} - {job.location}
                      </p>
                    </div>
                    <span
                      className={`rounded px-2 py-1 text-xs font-bold ${
                        job.status === "Published"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {job.status}
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                    {job.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => editJob(job)}
                      className="rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => void removeJob(job.id)}
                      className="rounded-md bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
