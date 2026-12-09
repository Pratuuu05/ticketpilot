import { z } from "zod";

export const registerSchema = z.object({
  businessName: z.string().trim().min(2, "Business name is required").max(80),
  name: z.string().trim().min(1, "Name is required").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(254),
  password: z
    .string()
    .min(10, "Password must be at least 10 characters")
    .max(72, "Password must be at most 72 characters"),
});