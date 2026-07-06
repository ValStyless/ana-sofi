// src/types/forum.ts
export interface User {
  id: string;
  username: string;
  role: string;
}

export interface ForumPost {
  id: string;
  content: string;
  images?: string[]; 
  createdAt: string;
  user: User;
}

export interface ForumThread {
  id: string;
  title: string;
  content: string;
  images?: string[]; 
  createdAt: string;
  replyCount: number;
  user: User;
  posts?: ForumPost[]; 
}