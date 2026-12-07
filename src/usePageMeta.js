import { useEffect } from "react";

/**
 * Sets the browser tab title for a route and, optionally, asks search engines not to index it
 * (e.g. the thank-you page). Both are restored when the page unmounts.
 */
const usePageMeta = (title, { noindex = false } = {}) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    let robots = null;
    if (noindex) {
      robots = document.createElement("meta");
      robots.name = "robots";
      robots.content = "noindex, nofollow";
      document.head.appendChild(robots);
    }

    return () => {
      document.title = previousTitle;
      if (robots) robots.remove();
    };
  }, [title, noindex]);
};

export default usePageMeta;
