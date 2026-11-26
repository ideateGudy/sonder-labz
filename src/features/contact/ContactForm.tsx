"use client";

import * as React from "react";
import { useActionState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { submitContactMessage } from "./actions";
import { CheckCircle2, Loader2 } from "lucide-react";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactMessage, null);
  const [showFormAgain, setShowFormAgain] = React.useState(false);

  const isSuccess = Boolean(state?.ok) && !showFormAgain;

  if (isSuccess) {
    return (
      <GlassCard tone="architectural" padding="lg" className="text-center py-12 space-y-4">
        <div className="mx-auto size-12 rounded-full bg-[color:var(--accent-text)]/15 flex items-center justify-center text-[color:var(--accent-text)]">
          <CheckCircle2 className="size-6" />
        </div>
        <h3 className="text-2xl font-bold font-display text-foreground">Message Sent</h3>
        <p className="text-muted-foreground max-w-[46ch] mx-auto text-sm leading-relaxed">
          {state?.message}
        </p>
        <div className="pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setShowFormAgain(true)}
          >
            Send another message
          </Button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard tone="architectural" padding="lg">
      <form
        action={(formData) => {
          setShowFormAgain(false);
          formAction(formData);
        }}
        className="space-y-6"
        noValidate
      >
        {state?.message && !state.ok && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-[var(--radius-sm)] border border-destructive/30 bg-destructive/10 p-3.5 text-sm text-destructive"
          >
            {state.message}
          </div>
        )}

        {/* Spam bot honeypot (visually hidden) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_url">Website</label>
          <input
            id="website_url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
            >
              Your Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              aria-invalid={Boolean(state?.errors?.name)}
              aria-describedby={state?.errors?.name ? "name-error" : undefined}
              placeholder="e.g. Alex Morgan"
              className="min-h-11 w-full rounded-[var(--radius-sm)] border border-input bg-[color:var(--surface-subtle)] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive"
            />
            {state?.errors?.name && (
              <p id="name-error" className="mt-1.5 text-xs text-destructive" role="alert">
                {state.errors.name[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
            >
              Work Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              required
              autoComplete="email"
              aria-invalid={Boolean(state?.errors?.email)}
              aria-describedby={state?.errors?.email ? "email-error" : undefined}
              placeholder="name@company.com"
              className="min-h-11 w-full rounded-[var(--radius-sm)] border border-input bg-[color:var(--surface-subtle)] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive"
            />
            {state?.errors?.email && (
              <p id="email-error" className="mt-1.5 text-xs text-destructive" role="alert">
                {state.errors.email[0]}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
          >
            Project Platform
          </label>
          <select
            id="projectType"
            name="projectType"
            defaultValue="not_sure"
            className="min-h-11 w-full rounded-[var(--radius-sm)] border border-input bg-[color:var(--surface-subtle)] px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <option value="web">Web Application</option>
            <option value="mobile">Mobile Application (iOS / Android)</option>
            <option value="desktop">Desktop Application (macOS / Windows / Linux)</option>
            <option value="not_sure">Multi-Platform / Not sure yet</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
          >
            Project Summary &amp; Objectives *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            aria-invalid={Boolean(state?.errors?.message)}
            aria-describedby={state?.errors?.message ? "message-error" : undefined}
            placeholder="Tell us what you are building, key problems to solve, and expected timeline..."
            className="w-full rounded-[var(--radius-sm)] border border-input bg-[color:var(--surface-subtle)] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive"
          />
          {state?.errors?.message && (
            <p id="message-error" className="mt-1.5 text-xs text-destructive" role="alert">
              {state.errors.message[0]}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isPending}
          variant="primary"
          size="lg"
          className="w-full"
        >
          {isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          <span>{isPending ? "Sending inquiry..." : "Send message"}</span>
        </Button>
      </form>
    </GlassCard>
  );
}
