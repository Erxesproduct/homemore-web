import { NextResponse } from "next/server";
import { getQPayRuntimeStatus } from "@/lib/qpay";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderNumber = searchParams.get("order") || searchParams.get("orderNumber");
  return NextResponse.json({
    received: true,
    orderNumber: orderNumber || null,
    status: "acknowledged",
    runtime: getQPayRuntimeStatus(),
    timestamp: new Date().toISOString(),
  });
}

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderNumber = searchParams.get("order") || searchParams.get("orderNumber");
  let payload: Record<string, unknown> = {};
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    // QPay callbacks may send an empty body with query params
  }

  return NextResponse.json({
    received: true,
    orderNumber: orderNumber || (typeof payload.sender_invoice_no === "string" ? payload.sender_invoice_no : null),
    status: "acknowledged",
    runtime: getQPayRuntimeStatus(),
    timestamp: new Date().toISOString(),
  });
}
