import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { theme } from "../../data/theme";

/**
 * Reusable Button primitive with >=44px touch target, squash-press feedback,
 * and consistent focus-visible treatment across buttons, anchors, and router links.
 */
export function Button({
  variant = "primary",
  href,
  to,
  className = "",
  children,
  ...rest
}) {
  const variantClasses = {
    primary: theme.buttons.primary,
    outline: theme.buttons.outline,
    accent: theme.buttons.accent,
    ghost:
      "inline-flex min-h-[44px] items-center justify-center gap-2 px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-text transition hover:text-primary active:scale-[0.98]",
  };

  const classes = `${variantClasses[variant] || variantClasses.primary} ${className}`.trim();

  if (to) {
    return (
      <RouterLink to={to} className={classes} {...rest}>
        {children}
      </RouterLink>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

/**
 * Reusable Badge primitive — always pairs indicator dot/icon with text
 * so color is never the sole carrier of meaning.
 */
export function Badge({ tone = "neutral", dot = false, className = "", children }) {
  const tones = {
    neutral: "border-border bg-page text-text",
    primary: "border-primary bg-primary-soft text-text",
    success: "border-status-success bg-status-success-soft text-status-success-strong",
    warning: "border-status-warning bg-status-warning-soft text-status-warning-strong",
    error: "border-status-error bg-status-error-soft text-status-error-strong",
  };

  const dotColors = {
    neutral: "bg-text",
    primary: "bg-primary",
    success: "bg-status-success",
    warning: "bg-status-warning",
    error: "bg-status-error",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 border-[1.5px] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
        tones[tone] || tones.neutral
      } ${className}`.trim()}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${dotColors[tone] || dotColors.neutral}`}
        />
      )}
      {children}
    </span>
  );
}

/**
 * Reusable StatusAlert banner with semantic icon, accessible live region, and dismiss action.
 */
export function StatusAlert({ variant = "success", message, onClose }) {
  if (!message) return null;

  const styles = {
    success: {
      box: "border-status-success bg-status-success-soft text-status-success-strong",
      label: "SUCCESS",
      symbol: "✓",
    },
    warning: {
      box: "border-status-warning bg-status-warning-soft text-status-warning-strong",
      label: "NOTICE",
      symbol: "!",
    },
    danger: {
      box: "border-status-error bg-status-error-soft text-status-error-strong",
      label: "ERROR",
      symbol: "✕",
    },
  };

  const current = styles[variant] || styles.success;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`border-[2px] px-4 py-3 font-mono text-xs ${current.box}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border border-current font-bold"
          >
            {current.symbol}
          </span>
          <div>
            <span className="mr-2 font-bold">{current.label}:</span>
            <span>{message}</span>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="min-h-[32px] min-w-[32px] font-bold hover:opacity-75"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
