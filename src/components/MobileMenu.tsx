"use client";

import { useEffect, useRef, useState } from "react";

export type MenuItem = { href: string; label: string };

/**
 * Hamburger disclosure for phone and tablet (below the lg breakpoint).
 * The language switcher lives outside this component, in the header itself.
 */
export default function MobileMenu({
  items,
  labels,
}: {
  items: MenuItem[];
  labels: { open: string; close: string; menu: string };
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocusIn);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocusIn);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <div ref={root} className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((value) => !value)}
        className="menu-btn -mr-2 flex h-11 w-11 cursor-pointer items-center justify-center"
      >
        <span className="menu-icon" data-open={open} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      {open && (
        <div
          className="menu-scrim"
          aria-hidden="true"
          onClick={() => {
            setOpen(false);
            button.current?.focus();
          }}
        />
      )}

      <div id="mobile-menu" hidden={!open} className="menu-panel">
        <nav aria-label={labels.menu} className="wrap py-2">
          <ul>
            {items.map((item, index) => (
              <li key={item.href} className="border-b border-line last:border-b-0">
                <a
                  ref={index === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="menu-link flex min-h-14 items-center font-display text-2xl font-bold tracking-tight"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
