import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(80),
  email: z.string().email("Enter an email like name@company.com.").max(254),
  projectType: z.enum(["web", "mobile", "desktop", "not_sure"]).optional(),
  message: z
    .string()
    .min(10, "Please provide at least a sentence explaining your project.")
    .max(2000),
  honeypot: z.string().max(0, "Invalid submission."),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
