import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().min(6).max(30),
  company: z.string().max(120).optional().or(z.literal("")),
  message: z.string().min(5).max(1000),
  source: z.string().max(80).optional(),
  website: z.string().optional(),
});

export const chatRequestSchema = z.object({
  scenario: z.enum(["dental", "beauty", "restaurant", "real-estate", "ecommerce"]),
  message: z.string().min(1).max(600),
  history: z
    .array(
      z.object({
        id: z.string(),
        role: z.enum(["assistant", "user"]),
        text: z.string(),
        createdAt: z.string(),
      }),
    )
    .max(30),
  leadState: z
    .object({
      name: z.string().optional(),
      phone: z.string().optional(),
      intent: z.string().optional(),
      budget: z.string().optional(),
    })
    .optional(),
});
