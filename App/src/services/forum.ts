export interface ThreadPreview {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  replyCount: number;
  user: {
    username: string;
    role?: string;
  };
}

import { buildApiUrl } from "../config/api";

const API_URL = buildApiUrl("");

export async function fetchForumPreviews(): Promise<ThreadPreview[]> {
  const res = await fetch(`${API_URL}/forum`);
  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }
  const data = await res.json();
  // Devolvemos solo los 2 primeros (o los que vengan)
  return data.slice(0, 2);
}