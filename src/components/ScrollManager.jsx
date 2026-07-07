import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Client-side routing doesn't reset scroll or honor #hash targets on its own.
// On every navigation: scroll to a hash target if present, otherwise jump to top.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname, hash]);

  return null;
}

export default ScrollManager;
