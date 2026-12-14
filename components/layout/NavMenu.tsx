"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import type { NavItem } from "@/lib/nav";
import { WhatsAppIcon } from "@/components/ui/icons";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/* ------------------------------------------------------------------ */
/* Desktop: disclosure dropdowns (click, hover, keyboard)              */
/* ------------------------------------------------------------------ */

function DesktopDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastPointer = useRef<string>("");
  const panelId = `nav-panel-${item.label.toLowerCase().replace(/\s+/g, "-")}`;
  const active = isActive(pathname, item.href);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: PointerEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
  }, [open]);

  // Close when the route changes.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape" && open) {
      setOpen(false);
      btnRef.current?.focus();
    }
    if (e.key === "ArrowDown" && document.activeElement === btnRef.current) {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => wrapRef.current?.querySelector<HTMLAnchorElement>(`#${panelId} a`)?.focus());
    }
  }

  return (
    <li
      ref={wrapRef}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setOpen(false), 140);
      }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={() => {
          // Hover already opened it for mouse users; a click should not close it again.
          if (lastPointer.current === "mouse") setOpen(true);
          else setOpen((o) => !o);
          lastPointer.current = "";
        }}
        className={`flex h-10 items-center gap-1 rounded-full px-3 text-[0.94rem] font-semibold transition-colors hover:bg-sand-2 ${
          active ? "text-leaf-700" : "text-ink"
        }`}
      >
        {item.label}
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div id={panelId} hidden={!open} className="absolute top-full left-1/2 z-50 w-[22rem] -translate-x-1/2 pt-3">
        <ul className="rounded-2xl bg-white p-2 shadow-[var(--shadow-lift)] ring-1 ring-ink/10">
          {item.children!.map((child) => {
            const current = pathname === child.href;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  aria-current={current ? "page" : undefined}
                  className={`block rounded-xl px-4 py-2.5 transition-colors hover:bg-sand ${current ? "bg-lime-soft" : ""}`}
                >
                  <span className="block font-semibold text-ink">{child.label}</span>
                  {child.description ? <span className="block text-sm text-muted">{child.description}</span> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item) =>
          item.children ? (
            <DesktopDropdown key={item.href} item={item} pathname={pathname} />
          ) : (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`flex h-10 items-center rounded-full px-3 text-[0.94rem] font-semibold transition-colors hover:bg-sand-2 ${
                  isActive(pathname, item.href) ? "text-leaf-700" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile: full-height drawer with accordion sections                  */
/* ------------------------------------------------------------------ */

export function MobileNav({
  items,
  telHref,
  phoneLabel,
  whatsappHref,
}: {
  items: NavItem[];
  telHref: string;
  phoneLabel: string;
  whatsappHref: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    function onKey(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        // Keep focus inside the open drawer.
        const nodes = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const visible = Array.from(nodes).filter((n) => n.offsetParent !== null);
        const first = visible[0];
        const last = visible[visible.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <div className="xl:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="grid size-11 place-items-center rounded-full text-ink ring-1 ring-ink/15 transition-colors hover:bg-sand-2"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </button>

      {/* Portalled to <body>: the header's backdrop-filter would otherwise clip a fixed overlay. */}
      {open
        ? createPortal(
            <div
              id="mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-0 z-[60] flex flex-col bg-sand motion-safe:animate-rise xl:hidden"
            >
              <div className="flex h-18 items-center justify-between border-b border-line px-4 sm:px-6">
                <span className="font-display text-lg font-bold">Menu</span>
                <button
                  type="button"
                  onClick={close}
                  className="grid size-11 place-items-center rounded-full ring-1 ring-ink/15 hover:bg-sand-2"
                >
                  <X className="size-5" aria-hidden="true" />
                  <span className="sr-only">Close menu</span>
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
                <ul className="divide-y divide-line">
                  {items.map((item) =>
                    item.children ? (
                      <li key={item.href}>
                        <button
                          type="button"
                          aria-expanded={section === item.href}
                          aria-controls={`m-${item.href.slice(1)}`}
                          onClick={() => setSection((s) => (s === item.href ? null : item.href))}
                          className="flex w-full items-center justify-between py-4 text-left font-display text-xl font-bold"
                        >
                          {item.label}
                          <ChevronDown
                            className={`size-5 transition-transform ${section === item.href ? "rotate-180" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                        {section === item.href ? (
                          <ul id={`m-${item.href.slice(1)}`} className="grid gap-1 pb-4">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  aria-current={pathname === child.href ? "page" : undefined}
                                  className={`block rounded-xl px-4 py-3 font-medium ${
                                    pathname === child.href ? "bg-lime-soft text-leaf-700" : "text-ink-2 hover:bg-white"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ) : (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={pathname === item.href ? "page" : undefined}
                          className="block py-4 font-display text-xl font-bold"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </nav>

              <div className="grid grid-cols-2 gap-3 border-t border-line bg-white p-4 sm:px-6">
                <a
                  href={telHref}
                  data-location="mobile_menu"
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-ink/20 font-semibold"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call
                  <span className="sr-only">{phoneLabel}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-location="mobile_menu"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white"
                >
                  <WhatsAppIcon className="size-5" />
                  WhatsApp
                </a>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
