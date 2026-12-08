import { useEffect } from 'react';

/** Setzt Seitentitel und Meta-Description (Ersatz für die document.title-Logik der Vue-Views). */
export function usePageMeta(title: string, description = ''): void {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
