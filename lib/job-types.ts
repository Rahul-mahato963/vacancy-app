export type JobStatus = "Published" | "Draft";

export type JobPost = {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  workMode: string;
  jobType: string;
  deadline: string;
  salary: string;
  openings: string;
  description: string;
  requirements: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
};

export type JobInput = Omit<JobPost, "id" | "createdAt" | "updatedAt">;
