import { buildApiUrl } from "../config/api";

const API_URL = buildApiUrl("");

export async function login(credentials: { email: string; password: string }) {
  const res = await fetch(buildApiUrl("auth/login"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const contentType = res.headers.get("content-type") || "";
  let data: any;
  if (contentType.includes("application/json")) {
    data = await res.json();
  } else {
    const txt = await res.text();
    data = { message: txt };
  }

  if (!res.ok) throw new Error(data.message || `Error HTTP ${res.status}`);
  return data; // { token, user }
}

export async function register(userData: {
  username: string;
  email: string;
  password: string;
  age: number;
  zone: string;
}) {
  const res = await fetch(buildApiUrl("auth/register"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const contentType = res.headers.get("content-type") || "";
  let data: any;
  if (contentType.includes("application/json")) {
    data = await res.json();
  } else {
    const txt = await res.text();
    data = { message: txt };
  }

  if (!res.ok) throw new Error(data.message || `Error HTTP ${res.status}`);
  return data;
}