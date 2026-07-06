import { useState, useEffect } from "react";
import { fetchForumPreviews, ThreadPreview } from "../services/forum";

export function useForumPreview() {
  const [threads, setThreads] = useState<ThreadPreview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const data = await fetchForumPreviews();
        if (isMounted) setThreads(data);
      } catch (error) {
        if (isMounted) setThreads([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => { isMounted = false; };
  }, []);

  return { threads, loading };
}