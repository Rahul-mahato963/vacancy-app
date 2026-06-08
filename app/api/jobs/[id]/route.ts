import { deleteJob, getJob, updateJob } from "@/lib/job-store";
import type { JobInput } from "@/lib/job-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cleanPatch(value: unknown): Partial<JobInput> {
  if (!value || typeof value !== "object") {
    throw new Error("Request body must be a job object.");
  }

  const body = value as Record<string, unknown>;
  const patch: Partial<JobInput> = {};

  for (const [key, rawValue] of Object.entries(body)) {
    if (
      key === "title" ||
      key === "company" ||
      key === "category" ||
      key === "location" ||
      key === "workMode" ||
      key === "jobType" ||
      key === "deadline" ||
      key === "salary" ||
      key === "openings" ||
      key === "description" ||
      key === "requirements"
    ) {
      if (typeof rawValue !== "string") {
        throw new Error(`${key} must be text.`);
      }

      patch[key] = rawValue.trim();
    }

    if (key === "status") {
      if (rawValue !== "Published" && rawValue !== "Draft") {
        throw new Error("status must be Published or Draft.");
      }

      patch.status = rawValue;
    }
  }

  return patch;
}

export async function GET(_request: Request, ctx: RouteContext<"/api/jobs/[id]">) {
  const { id } = await ctx.params;
  const job = await getJob(id);

  if (!job) {
    return Response.json({ error: "Job not found." }, { status: 404 });
  }

  return Response.json({ job });
}

export async function PATCH(
  request: Request,
  ctx: RouteContext<"/api/jobs/[id]">,
) {
  try {
    const { id } = await ctx.params;
    const job = await updateJob(id, cleanPatch(await request.json()));

    if (!job) {
      return Response.json({ error: "Job not found." }, { status: 404 });
    }

    return Response.json({ job });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid request." },
      { status: 400 },
    );
  }
}

export async function DELETE(
  _request: Request,
  ctx: RouteContext<"/api/jobs/[id]">,
) {
  const { id } = await ctx.params;
  const deleted = await deleteJob(id);

  if (!deleted) {
    return Response.json({ error: "Job not found." }, { status: 404 });
  }

  return Response.json({ ok: true });
}
