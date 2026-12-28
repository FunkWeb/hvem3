import { useEffect } from "react";

// Set the browser tab title when the title changes.
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}