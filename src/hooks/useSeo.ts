import { useEffect } from 'react';

interface SeoMetaOptions {
  title: string;
  description: string;
}

export function useSeo({ title, description }: SeoMetaOptions) {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector: string, content: string) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute('content', content);
      }
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
  }, [title, description]);
}
