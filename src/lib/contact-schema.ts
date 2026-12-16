import { z } from "zod";
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(100, "Keep your name under 100 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => !v || /^[+\d\s().-]{5,40}$/.test(v), "Please enter a valid phone number."),
  subject: z.string().trim().min(1, "Please enter a subject.").max(200),
  message: z
    .string()
    .trim()
    .min(1, "Please tell us how we can help.")
    .max(3000, "Keep your message under 3,000 characters."),
  trap: z.string().max(200).default(""),
});
