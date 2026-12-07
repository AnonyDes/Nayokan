"use client";

import type { SiteNavigation, SiteSettings } from "@/platform/content/types";
import { handlePreviewClick } from "@/platform/sites/preview-nav";
import { confirmedContactLines } from "@/platform/content/contact";

// Site footer — ports the shared design footer (brand + columns + bottom bar).
export function SiteFooter({ nav, settings }: { nav: SiteNavigation; settings: SiteSettings }) {
  // Only confirmed contact details are listed; with none, the block is omitted.
  const contact = confirmedContactLines(settings);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo-mark.svg"
              alt={settings.name}
              style={{ height: 40, width: "auto", filter: "brightness(0) invert(1)" }}
            />
            <div className="footer-tag">{settings.tagline ?? settings.defaultSeo.description}</div>
            {contact.length > 0 && (
              <address className="footer-col" style={{ marginTop: 32, fontStyle: "normal" }}>
                <h4>Contact</h4>
                <ul>
                  {contact.map((l) => (
                    <li key={l.key}>
                      <span style={{ color: "var(--muted-invert)" }}>{l.label} · </span>
                      {l.href ? (
                        <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                          {l.value}
                        </a>
                      ) : (
                        l.value
                      )}
                    </li>
                  ))}
                </ul>
              </address>
            )}
          </div>
          {nav.footerColumns.map((col) => (
            <div className="footer-col" key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.id}>
                    <a href={l.href} onClick={(e) => handlePreviewClick(e, l.href)}>
                      {l.label}
                      {l.crossSite ? " ↗" : ""}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© Nayokan 2026 · Yaoundé, Cameroon</span>
          <span className="footer-legal">
            <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
