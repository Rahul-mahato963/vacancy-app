import { createJob, getJobs } from "@/lib/job-store";
import type { JobInput } from "@/lib/job-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requiredFields: Array<keyof JobInput> = [
  "title",
  "company",
  "category",
  "location",
  "workMode",
  "jobType",
  "deadline",
  "openings",
  "description",
  "requirements",
  "status",
];

function isJobStatus(value: unknown) {
  return value === "Published" || value === "Draft";
}

function parseJobInput(value: unknown): JobInput {
  if (!value || typeof value !== "object") {
    throw new Error("Request body must be a job object.");
  }

  const body = value as Record<string, unknown>;

  for (const field of requiredFields) {
    if (typeof body[field] !== "string" || body[field].trim() === "") {
      throw new Error(`${field} is required.`);
    }
  }

  if (!isJobStatus(body.status)) {
    throw new Error("status must be Published or Draft.");
  }

  return {
    title: String(body.title).trim(),
    company: String(body.company).trim(),
    category: String(body.category).trim(),
    location: String(body.location).trim(),
    workMode: String(body.workMode).trim(),
    jobType: String(body.jobType).trim(),
    deadline: String(body.deadline).trim(),
    salary: typeof body.salary === "string" ? body.salary.trim() : "",
    openings: String(body.openings).trim(),
    description: String(body.description).trim(),
    requirements: String(body.requirements).trim(),
    status: body.status,
  };
}

export async function GET() {
  const jobs = await getJobs();
  return Response.json({ jobs });
}

export async function POST(request: Request) {
  try {
    const input = parseJobInput(await request.json());
    const job = await createJob(input);

    return Response.json({ job }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid request." },
      { status: 400 },
    );
  }
}
