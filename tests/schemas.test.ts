import test from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "../src/features/contact/schema";
import { contentSchemas } from "../src/features/content/schemas";
import { defaults } from "../src/features/content/defaults";

test("contactSchema accepts valid inquiry payload", () => {
  const result = contactSchema.safeParse({
    name: "Alex Morgan",
    email: "alex@example.com",
    projectType: "web",
    message: "We are building a B2B telemetry dashboard and need architecture help.",
    honeypot: "",
  });
  assert.equal(result.success, true);
});

test("contactSchema rejects invalid email and triggered honeypot", () => {
  const badEmail = contactSchema.safeParse({
    name: "Alex",
    email: "not-an-email",
    message: "Valid length message for testing.",
    honeypot: "",
  });
  assert.equal(badEmail.success, false);

  const botSubmit = contactSchema.safeParse({
    name: "Bot",
    email: "bot@example.com",
    message: "Spam message with enough characters.",
    honeypot: "https://spam.example",
  });
  assert.equal(botSubmit.success, false);
});

test("all default content blocks satisfy their Zod schemas", () => {
  for (const [key, schema] of Object.entries(contentSchemas)) {
    const k = key as keyof typeof defaults;
    const parsed = schema.safeParse(defaults[k]);
    assert.equal(parsed.success, true, `Default content for "${key}" should be valid`);
  }
});
