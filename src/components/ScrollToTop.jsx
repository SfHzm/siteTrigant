import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Désactive la restauration automatique du scroll par le navigateur
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
