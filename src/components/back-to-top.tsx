"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center border-[3px] border-[color:var(--accent-border)] bg-[color:var(--accent-main)] text-xl text-[color:var(--accent-ink)] shadow-[5px_5px_0_var(--shadow-accent)] transition hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_var(--shadow-accent)]"
    >
      <FiArrowUp aria-hidden="true" />
    </button>
  );
}
