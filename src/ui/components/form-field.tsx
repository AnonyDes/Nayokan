"use client";

import type { ReactNode } from "react";

// `.ff` form-field wrapper — label, control, hint, error message (phase3b).
export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  optional,
  optionalLabel = "optional",
  children,
  className = "",
}: {
  label: ReactNode;
  htmlFor?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  optional?: boolean;
  optionalLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`ff${error ? " err" : ""} ${className}`.trim()}>
      <label htmlFor={htmlFor}>
        {label}
        {optional && <span className="ff-optional"> ({optionalLabel})</span>}
        {required && <span className="req"> *</span>}
      </label>
      {children}
      {hint && !error && <span className="hint">{hint}</span>}
      {error && (
        <span className="err-msg" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
