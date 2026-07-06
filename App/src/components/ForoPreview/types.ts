export interface ForumUser {
  username: string;
}

export interface ThreadType {
  id: string | number;
  title: string;
  content: string;
  user: ForumUser;
  replyCount: number;
}