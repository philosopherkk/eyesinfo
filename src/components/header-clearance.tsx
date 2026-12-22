import { useEffect } from "react";

/**
 * Keep --header-h equal to the sticky site header so in-page jumps
 * clear the bar after type-size changes. Observes the shell header only.
 */
export function HeaderClearance() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site] > header");
    if (!header) return;

    const apply = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--header-h", `${height}px`);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);
    window.addEventListener("resize", apply);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, []);

  return null;
}
