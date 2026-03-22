import { QueryRequest, QueryResponse } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://langgraph-backend.vercel.app";

export async function postQuery(req: QueryRequest): Promise<QueryResponse> {
  const res = await fetch(`${API_BASE}/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
}
