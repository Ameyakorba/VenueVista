import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid phone number"),
  venueId: z.string().min(1, "Please select a venue"),
  eventType: z.enum(["Wedding", "Corporate", "Party", "Conference", "Other"], {
    message: "Select an event type",
  }),
  eventDate: z
    .string()
    .min(1, "Pick an event date")
    .refine((d) => new Date(d) > new Date(), "Date must be in the future"),
  guestCount: z.coerce.number({ message: "Enter guest count" }).int().min(1, "At least 1 guest").max(5000, "Max 5000 guests"),
  message: z.string().max(500, "Max 500 characters").optional(),
  website: z.string().max(0).optional(), // honeypot
});

export type EnquiryInput = z.infer<typeof enquirySchema>;