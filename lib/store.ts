import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Inquiry, InquiryInput } from "./types";

/**
 * Minimal JSON-file persistence for form submissions.
 * Swap for a real database (Postgres, MongoDB, etc.) in production —
 * only this module needs to change.
 *
 * On Vercel the deployment filesystem is read-only, so data goes to /tmp.
 * That is fine for a demo but NOT durable: it is per-instance and is wiped
 * when the function cold-starts.
 */
const DATA_DIR = process.env.VERCEL ? path.join("/tmp", "arhan-data") : path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "inquiries.json");

let queue: Promise<unknown> = Promise.resolve();

async function readAll(): Promise<Inquiry[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Inquiry[];
  } catch {
    return [];
  }
}

export async function listInquiries(): Promise<Inquiry[]> {
  const all = await readAll();
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function saveInquiry(input: Omit<InquiryInput, "website">, source: string): Promise<Inquiry> {
  const task = queue.then(async () => {
    const all = await readAll();
    const id = randomUUID();
    const inquiry: Inquiry = {
      ...input,
      id,
      reference: `ARH-${input.type.slice(0, 3).toUpperCase()}-${id.slice(0, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      source,
    };
    all.push(inquiry);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(all, null, 2), "utf8");
    return inquiry;
  });
  queue = task.catch(() => undefined);
  return task;
}
