import { MongoClient } from "mongodb";
import type { JobInput, JobPost } from "./job-types";

const seedJob: JobPost = {
  id: "job-1",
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
  createdAt: "2026-05-30T00:00:00.000Z",
  updatedAt: "2026-05-30T00:00:00.000Z",
};

let clientPromise: Promise<MongoClient> | null = null;

function getMongoUri() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGO_URI is not set.");
  }

  return uri;
}

function getClient() {
  if (!clientPromise) {
    const client = new MongoClient(getMongoUri());
    clientPromise = client.connect();
  }

  return clientPromise;
}

async function getCollection() {
  const client = await getClient();
  const collection = client.db().collection<JobPost>("jobs");
  await collection.createIndex({ id: 1 }, { unique: true });
  return collection;
}

async function seedIfEmpty() {
  const collection = await getCollection();
  const count = await collection.estimatedDocumentCount();

  if (count === 0) {
    await collection.insertOne(seedJob);
  }
}

function withoutMongoId(job: JobPost & { _id?: unknown }): JobPost {
  return {
    id: job.id,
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
    createdAt: job.createdAt,
    updatedAt: job.updatedAt,
  };
}

export async function getJobs() {
  await seedIfEmpty();
  const collection = await getCollection();
  const jobs = await collection.find().sort({ createdAt: -1 }).toArray();
  return jobs.map(withoutMongoId);
}

export async function getJob(id: string) {
  await seedIfEmpty();
  const collection = await getCollection();
  const job = await collection.findOne({ id });
  return job ? withoutMongoId(job) : null;
}

export async function createJob(input: JobInput) {
  const collection = await getCollection();
  const now = new Date().toISOString();
  const job: JobPost = {
    ...input,
    id: `job-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };

  await collection.insertOne(job);
  return job;
}

export async function updateJob(id: string, input: Partial<JobInput>) {
  const collection = await getCollection();
  const updatedAt = new Date().toISOString();

  const result = await collection.findOneAndUpdate(
    { id },
    { $set: { ...input, updatedAt } },
    { returnDocument: "after" },
  );

  return result ? withoutMongoId(result) : null;
}

export async function deleteJob(id: string) {
  const collection = await getCollection();
  const result = await collection.deleteOne({ id });
  return result.deletedCount === 1;
}
