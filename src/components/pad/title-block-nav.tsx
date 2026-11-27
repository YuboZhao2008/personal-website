"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import { navigation, sheets } from "@/data/profile";
import { pickActiveSheet } from "@/lib/nav/sheet-spy";

const pad2 = (n: number) => String(n).padStart(2, "0");

function useActiveSheet(): string {
  const [active, setActive] = useState("home");
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rects = sheets.flatMap(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return [];
        const r = el.getBoundingClientRect();
        return [{ id, top: r.top, bottom: r.bottom }];
      });
      const next = pickActiveSheet(rects, window.innerHeight);
      if (next) setActive(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return active;
}

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function TitleBlockNav() {
  const active = useActiveSheet();
  const hydrated = useSyncExternalStore(subscribe, clientReady, serverReady);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const navigatedFromDialog = useRef(false);
  const index = Math.max(0, sheets.findIndex((s) => s.id === active));
  const counter = `${pad2(index + 1)} of ${pad2(sheets.length)}`;

  useEffect(() => {
    // Keep in step with the 899px breakpoint in nav.css.
    const wide = matchMedia("(min-width: 900px)");
    const close = () => dialog.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  function closeDialog() {
    dialog.current?.close();
  }

  function navigateFromDialog() {
    navigatedFromDialog.current = true;
    dialog.current?.close();
  }

  function restoreFocus() {
    // After a link jump, focus belongs to the chosen sheet, not the menu button.
    if (navigatedFromDialog.current) {
      navigatedFromDialog.current = false;
      return;
    }
    toggle.current?.focus({ preventScroll: true });
  }

  const links = (inDialog: boolean) =>
    navigation.map(({ id, label, href }) => (
      <a
        key={id}
        href={href}
        aria-current={(active === "appendix" ? "problems" : active) === id ? "location" : undefined}
        onClick={inDialog ? navigateFromDialog : undefined}
      >
        {label}
      </a>
    ));

  return (
    <header className="title-nav">
      <div className="title-nav__inner container">
        <a className="title-nav__mark" href="#home" aria-label="YZ, back to the top">
          YZ
        </a>
        <div className="title-nav__cell title-nav__engineer">
          <span className="label">Engineer</span>
          <span className="title-nav__value">Yubo Zhao</span>
        </div>
        <nav className="title-nav__links" aria-label="Sheets">
          {links(false)}
        </nav>
        <div className="title-nav__cell title-nav__sheet">
          <span className="label">Sheet</span>
          <span className="title-nav__value mono" data-testid="sheet-counter">
            {counter}
          </span>
        </div>
        {hydrated ? <button
          ref={toggle}
          type="button"
          className="title-nav__menu"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu size={20} aria-hidden="true" />
          <span className="visually-hidden">Open sheet index</span>
        </button> : <details className="title-nav__fallback">
          <summary aria-label="Open sheet index"><Menu size={20} aria-hidden="true" /></summary>
          <nav aria-label="Sheet index">{links(false)}</nav>
        </details>}
      </div>
      <dialog
        ref={dialog}
        className="title-nav__dialog"
        aria-label="Sheet index"
        onClose={restoreFocus}
      >
        <button type="button" className="title-nav__close" onClick={closeDialog}>
          <X size={20} aria-hidden="true" />
          <span className="visually-hidden">Close sheet index</span>
        </button>
        <nav aria-label="Sheets (index)">{links(true)}</nav>
      </dialog>
    </header>
  );
}
