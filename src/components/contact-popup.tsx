import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";

const KEY = "dynalite-contact-popup";

export function ContactPopup() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onContact = pathname === "/contact";
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (onContact) return;
    try {
      if (sessionStorage.getItem(KEY) === "1") return;
    } catch {
      /* show the note if storage is blocked */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setOpen(true), reduced ? 0 : 800);
    return () => window.clearTimeout(timer);
  }, [onContact]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    function close() {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* closing still works */
      }
      setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  function dismiss() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* closing still works */
    }
    setOpen(false);
  }

  if (!open || onContact) return null;

  return (
    <div className="popup-backdrop" onClick={dismiss}>
      <div
        className="popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} className="popup-close" type="button" onClick={dismiss}>
          Close
        </button>
        <p className="kicker">World-leading consulting</p>
        <h2 id={titleId}>Contact us now</h2>
        <p>
          Dynalite programming for luxury villas. Fifteen years of software, applied to houses that have to
          feel finished after dark.
        </p>
        <p className="fine">
          Write first. The direct number is sent back by email. The phone line is under a high load.
        </p>
        <div className="popup-actions">
          <Link className="button" to="/contact" onClick={dismiss}>
            Contact us now
          </Link>
          <button className="button ghost" type="button" onClick={dismiss}>
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
