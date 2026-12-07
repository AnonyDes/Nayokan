"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Cta, NavItem } from "@/platform/content/types";
import { handlePreviewClick } from "@/platform/sites/preview-nav";
import { siteUrl } from "@/platform/sites/registry";
import type { SiteId } from "@/platform/sites/types";

// Site navigation — ports Designs/partials/nav.html + scripts/system.js
// (scrolled state) + scripts/mobile-nav.js (off-canvas panel), upgraded for
// WCAG 2.2: role=dialog, aria-modal, Escape, focus trap, scroll lock.
export function SiteNav({
  items,
  cta,
  homeHref = "/",
  homeLabel = "NAYOKAN",
  siteId = "corporate",
}: {
  items: NavItem[];
  cta?: Cta;
  homeHref?: string;
  homeLabel?: string;
  siteId?: SiteId;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Close the panel when the route changes (adjust-during-render pattern).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  // Lock scroll while open.
  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    if (open) {
      const first = panelRef.current?.querySelector<HTMLElement>("a, button");
      first?.focus();
    }
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  // Escape + focus trap.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Compare paths, not raw hrefs: a sub-site's home link ("/" on its own
  // domain, "/vti" on preview hosts) must only be active on that exact page,
  // never as a prefix of every other page.
  const homePath = toPath(homeHref);
  const isActive = (item: NavItem) => {
    if (item.crossSite) return false;
    const target = toPath(item.href);
    if (target === homePath || target === "/") return pathname === target;
    return pathname === target || pathname.startsWith(`${target}/`);
  };
  // Corporate links into VTI / Startup Centre play the world-entry transition.
  const transitionFor = (item: NavItem) => (siteId === "corporate" && item.crossSite ? worldOf(item.href) : undefined);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`} role="banner">
        <div className="nav-inner">
          <a href={homeHref} className="nav-logo" aria-label="Nayokan — home" onClick={(e) => handlePreviewClick(e, homeHref)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-mark.svg" alt="" width={34} height={34} />
            <span className="wordmark">{homeLabel}</span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            {items.map((item) =>
              item.children?.length ? (
                <NavDropdown
                  key={item.id}
                  item={item}
                  active={isActive(item) || item.children.some(isActive)}
                  isActive={isActive}
                  transitionFor={transitionFor}
                />
              ) : (
                <a
                  key={item.id}
                  href={item.href}
                  className={`nav-link${isActive(item) ? " active" : ""}`}
                  aria-current={isActive(item) ? "page" : undefined}
                  data-world-transition={transitionFor(item)}
                  onClick={(e) => handlePreviewClick(e, item.href)}
                >
                  {item.label}
                  {item.crossSite ? " ↗" : ""}
                </a>
              ),
            )}
          </nav>
          <div className="nav-actions">
            {cta && (
              <a href={cta.href} className="nav-cta" onClick={(e) => handlePreviewClick(e, cta.href)}>
                {cta.label}
              </a>
            )}
            <button
              ref={burgerRef}
              type="button"
              className="nav-burger"
              aria-label={open ? "Close menu" : "Menu"}
              aria-expanded={open}
              aria-controls="nav-mobile-panel"
              onClick={() => setOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <aside
        ref={panelRef}
        id="nav-mobile-panel"
        className={`nav-mobile-panel${open ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        // Keep it out of the tab order and AT tree while closed.
        {...(open ? {} : { inert: true as unknown as boolean })}
      >
        <nav className="nav-mobile-links" aria-label="Primary — mobile">
          {items.map((item, i) => (
            <div key={item.id}>
              <a
                href={item.href}
                aria-current={isActive(item) ? "page" : undefined}
                data-world-transition={transitionFor(item)}
                onClick={(e) => handlePreviewClick(e, item.href)}
              >
                <span>
                  {item.label}
                  {item.crossSite ? " ↗" : ""}
                </span>
                <span className="meta">{String(i + 1).padStart(2, "0")}</span>
              </a>
              {item.children?.length ? (
                <ul className="nav-mobile-sub">
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <a
                        href={child.href}
                        aria-current={isActive(child) ? "page" : undefined}
                        data-world-transition={transitionFor(child)}
                        onClick={(e) => handlePreviewClick(e, child.href)}
                      >
                        <span>
                          {child.label}
                          {child.crossSite ? " ↗" : ""}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </nav>
        {cta && (
          <div style={{ paddingTop: 20 }}>
            <a href={cta.href} className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "16px 20px" }} onClick={(e) => handlePreviewClick(e, cta.href)}>
              {cta.label} <span className="arrow">→</span>
            </a>
          </div>
        )}

        {/* Sub-sites only: cross-navigation back into the wider ecosystem. The
            corporate site introduces VTI and the Startup Centre on What We Do
            instead of linking to them from its navigation. */}
        {siteId !== "corporate" && (
        <div className="nav-mobile-worlds" style={{ marginTop: 24, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 12 }}>
            NAYOKAN ECOSYSTEM
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              { label: "Nayokan", href: siteUrl("corporate", "/"), active: false },
              { label: "VTI ↗", href: siteUrl("vti", "/"), active: siteId === "vti" },
              { label: "Startup Centre ↗", href: siteUrl("startup", "/"), active: siteId === "startup" },
              { label: "Venture Capital", href: siteUrl("corporate", "/venture-capital"), active: false },
              { label: "Hospitality", href: siteUrl("corporate", "/hospitality"), active: false },
              { label: "Contact", href: siteUrl("corporate", "/contact"), active: false },
            ].map((eco) => (
              <a
                key={eco.label}
                href={eco.href}
                style={{
                  padding: "10px 12px",
                  fontSize: "0.82rem",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  background: eco.active ? "var(--ink)" : "var(--bone)",
                  color: eco.active ? "var(--paper)" : "var(--ink)",
                  borderRadius: "var(--radius)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
                onClick={(e) => handlePreviewClick(e, eco.href)}
              >
                {eco.label}
              </a>
            ))}
          </div>
        </div>
        )}

        <div className="nav-mobile-foot">
          <span>© Nayokan · 2026</span>
        </div>
      </aside>
    </>
  );
}

/** Desktop dropdown for a nav item with children (e.g. corporate "Services").
 *  Shown on hover via CSS; click/Enter toggles it (aria-expanded); Escape and outside clicks close it. */
function NavDropdown({
  item,
  active,
  isActive,
  transitionFor,
}: {
  item: NavItem;
  active: boolean;
  isActive: (i: NavItem) => boolean;
  transitionFor: (i: NavItem) => "vti" | "startup" | undefined;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = `nav-dd-${item.id}`;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`nav-dropdown${open ? " open" : ""}`} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className={`nav-link nav-dropdown-toggle${active ? " active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
        <span className="nav-dropdown-caret" aria-hidden="true">▾</span>
      </button>
      <ul id={id} className="nav-dropdown-menu">
        {item.children!.map((child) => (
          <li key={child.id}>
            <a
              href={child.href}
              aria-current={isActive(child) ? "page" : undefined}
              data-world-transition={transitionFor(child)}
              onClick={(e) => {
                setOpen(false);
                handlePreviewClick(e, child.href);
              }}
            >
              {child.label}
              {child.crossSite ? " ↗" : ""}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function toPath(href: string): string {
  try {
    const p = new URL(href, "http://nayokan.local").pathname;
    return p.length > 1 ? p.replace(/\/+$/, "") : p;
  } catch {
    return href;
  }
}

/** Which sub-site a cross-site href points at (subdomain or preview path). */
function worldOf(href: string): "vti" | "startup" | undefined {
  try {
    const u = new URL(href, "http://nayokan.local");
    if (u.hostname.startsWith("vti.") || u.pathname === "/vti" || u.pathname.startsWith("/vti/")) return "vti";
    if (u.hostname.startsWith("startup.") || u.pathname === "/startup" || u.pathname.startsWith("/startup/")) return "startup";
  } catch {
    // fall through
  }
  return undefined;
}
