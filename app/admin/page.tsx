import AdminPosting from "./admin-posting";
import { getJobs } from "@/lib/job-store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const jobs = await getJobs();

  return <AdminPosting initialJobs={jobs} />;
}
