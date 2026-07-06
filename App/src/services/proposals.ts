import { buildApiUrl } from "../config/api";

const API_URL = buildApiUrl("");

export async function submitProposal(data: {
  fullName: string;
  phone: string;
  email: string;
  message: string;
}) {
  const res = await fetch(`${API_URL}/proposals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Error ${res.status}: ${errorText}`);
  }
  return res.json();
}