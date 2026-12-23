"use client";

import { useEffect, useSyncExternalStore, type ChangeEvent } from "react";
import {
  CAMPAIGN_STORAGE_KEY,
  HEARD_ABOUT_OPTIONS,
  formatCampaign,
  parseCampaign,
  readCampaign,
  type Campaign,
} from "@/platform/forms/attribution";
import { en, type CommonText } from "@/platform/i18n/en";

// Source and campaign capture for public forms (W-05).
//
// - <CampaignCapture /> keeps utm_* / ref from the landing URL in
//   sessionStorage so they survive navigation to the form page. Mount it once
//   per site layout; <FormAttribution /> also captures, for visitors who land
//   directly on a form page.
// - <FormAttribution /> renders the hidden `sourcePage` and `campaign` inputs.
// - <HeardAboutSelect /> is the optional "How did you hear about us?" control;
//   each form wraps it in its own field markup.

function storedCampaign(): Campaign | null {
  try {
    return readCampaign(window.sessionStorage.getItem(CAMPAIGN_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** Campaign from the current URL, else the one kept for this session. */
function currentCampaign(): Campaign | null {
  return parseCampaign(window.location.search, window.location.pathname) ?? storedCampaign();
}

function rememberCampaign() {
  const fromUrl = parseCampaign(window.location.search, window.location.pathname);
  if (!fromUrl) return;
  try {
    window.sessionStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(fromUrl));
  } catch {
    // Storage blocked: the campaign is still sent from this page's URL.
  }
}

// Client navigations change the URL without an event; re-read on popstate and
// on every render (snapshots are strings, so unchanged values are stable).
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}
const pageSnapshot = () => window.location.pathname;
const campaignSnapshot = () => formatCampaign(currentCampaign());
const serverSnapshot = () => "";

export function CampaignCapture() {
  useEffect(rememberCampaign, []);
  return null;
}

export function FormAttribution() {
  const page = useSyncExternalStore(subscribe, pageSnapshot, serverSnapshot);
  const campaign = useSyncExternalStore(subscribe, campaignSnapshot, serverSnapshot);
  useEffect(rememberCampaign, []);

  return (
    <>
      <input type="hidden" name="sourcePage" value={page} />
      <input type="hidden" name="campaign" value={campaign} />
    </>
  );
}

export function HeardAboutSelect({
  id,
  value,
  onChange,
  text = en.common,
}: {
  id: string;
  value?: string;
  onChange?: (value: string) => void;
  text?: CommonText;
}) {
  const controlled = value !== undefined
    ? { value, onChange: (e: ChangeEvent<HTMLSelectElement>) => onChange?.(e.target.value) }
    : { defaultValue: "" };
  return (
    <select id={id} name="heardAbout" {...controlled}>
      <option value="">{text.select}</option>
      {HEARD_ABOUT_OPTIONS.map((o) => (
        <option key={o} value={o}>
          {text.heardAbout.options[o]}
        </option>
      ))}
    </select>
  );
}

export const HEARD_ABOUT_LABEL = en.common.heardAbout.label;
