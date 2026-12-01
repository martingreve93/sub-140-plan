import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { planStates } from "@/db/schema";

export const dynamic = "force-dynamic";

const CODE = /^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$/;
const MAX_BYTES = 400_000;

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code") ?? "";
  if (!CODE.test(code)) {
    return NextResponse.json({ error: "Invalid sync code" }, { status: 400 });
  }
  try {
    const rows = await db.select().from(planStates).where(eq(planStates.code, code)).limit(1);
    const row = rows[0];
    if (!row) return NextResponse.json({ error: "No backup found for this code" }, { status: 404 });
    return NextResponse.json({ state: row.data, updatedAt: row.updatedAt });
  } catch {
    return NextResponse.json({ error: "Backup storage unavailable" }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) {
      return NextResponse.json({ error: "Backup too large" }, { status: 413 });
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  const { code, state } = body as { code?: unknown; state?: unknown };
  if (typeof code !== "string" || !CODE.test(code)) {
    return NextResponse.json({ error: "Invalid sync code" }, { status: 400 });
  }
  if (typeof state !== "object" || state === null || Array.isArray(state)) {
    return NextResponse.json({ error: "Invalid state" }, { status: 400 });
  }

  try {
    const now = new Date();
    await db
      .insert(planStates)
      .values({ code, data: state, updatedAt: now })
      .onConflictDoUpdate({ target: planStates.code, set: { data: state, updatedAt: now } });
    return NextResponse.json({ ok: true, updatedAt: now });
  } catch {
    return NextResponse.json({ error: "Backup storage unavailable" }, { status: 503 });
  }
}
