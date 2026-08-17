import { promises as fs } from "fs";
import path from "path";
import { Invoice, InvoiceStatus } from "@/types";
import { generateInvoiceCode } from "./invoice-code";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "orders.json");

// Serializes writes so two concurrent requests never clobber each other.
// Fine for a single Node.js server process (VPS / self-host). If you deploy
// to a serverless platform with an ephemeral filesystem (e.g. Vercel),
// swap this module out for a real database (Postgres, SQLite on a volume,
// Supabase, etc.) — the function signatures below are the only thing the
// rest of the app depends on.
let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
  }
}

async function readAll(): Promise<Invoice[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  try {
    return JSON.parse(raw) as Invoice[];
  } catch {
    return [];
  }
}

async function writeAll(invoices: Invoice[]): Promise<void> {
  await ensureFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(invoices, null, 2), "utf-8");
}

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = writeQueue.then(fn, fn);
  // swallow errors for the chain itself so one failed op doesn't wedge the queue
  writeQueue = run.catch(() => undefined);
  return run;
}

export async function createInvoice(
  data: Omit<Invoice, "code" | "createdAt" | "updatedAt" | "history">
): Promise<Invoice> {
  return withLock(async () => {
    const invoices = await readAll();

    let code = generateInvoiceCode();
    while (invoices.some((inv) => inv.code === code)) {
      code = generateInvoiceCode();
    }

    const now = new Date().toISOString();
    const invoice: Invoice = {
      ...data,
      code,
      createdAt: now,
      updatedAt: now,
      history: [{ status: data.status, at: now, note: "Invoice dibuat" }],
    };

    invoices.push(invoice);
    await writeAll(invoices);
    return invoice;
  });
}

export async function getInvoiceByCode(code: string): Promise<Invoice | undefined> {
  const invoices = await readAll();
  return invoices.find((inv) => inv.code === code.toUpperCase());
}

export async function getInvoiceByMidtransOrderId(orderId: string): Promise<Invoice | undefined> {
  const invoices = await readAll();
  return invoices.find((inv) => inv.midtransOrderId === orderId);
}

export async function findInvoices(query: string): Promise<Invoice[]> {
  const invoices = await readAll();
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return invoices
    .filter(
      (inv) =>
        inv.code.toLowerCase().includes(q) ||
        inv.customerContact.toLowerCase().includes(q)
    )
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function listAllInvoices(): Promise<Invoice[]> {
  const invoices = await readAll();
  return invoices.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function updateInvoice(
  code: string,
  updater: (invoice: Invoice) => Invoice
): Promise<Invoice | undefined> {
  return withLock(async () => {
    const invoices = await readAll();
    const idx = invoices.findIndex((inv) => inv.code === code.toUpperCase());
    if (idx === -1) return undefined;

    const updated = updater(invoices[idx]);
    updated.updatedAt = new Date().toISOString();
    invoices[idx] = updated;
    await writeAll(invoices);
    return updated;
  });
}

export async function setInvoiceStatus(
  code: string,
  status: InvoiceStatus,
  note?: string
): Promise<Invoice | undefined> {
  return updateInvoice(code, (invoice) => {
    const now = new Date().toISOString();
    return {
      ...invoice,
      status,
      paidAt: status === "DIBAYAR" && !invoice.paidAt ? now : invoice.paidAt,
      history: [...invoice.history, { status, at: now, note }],
    };
  });
}
