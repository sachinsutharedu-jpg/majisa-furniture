import { z } from "zod";

export const MAX_FILES = 5;
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // Vercel functions accept ~4.5 MB bodies
export const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

const base = {
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,15}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email")]),
  city: z.string().trim().min(2, "Please enter your city").max(60),
  message: z.string().trim().max(2000).default(""),
};

export const pieceEnquirySchema = z.object({
  type: z.literal("piece"),
  ...base,
  furnitureType: z.string().trim().min(2, "What would you like made?").max(80),
  dimensions: z.string().trim().max(200).default(""),
  material: z.string().trim().max(80).default(""),
  budget: z.string().trim().max(40).default(""),
});

export const fullHomeEnquirySchema = z.object({
  type: z.literal("full_home"),
  ...base,
  propertyType: z.string().trim().min(1, "Choose a property type").max(40),
  rooms: z.array(z.string().max(40)).max(20).default([]),
  budget: z.string().trim().max(40).default(""),
  timeline: z.string().trim().max(40).default(""),
  possession: z.string().trim().max(40).default(""),
});

export const enquirySchema = z.discriminatedUnion("type", [pieceEnquirySchema, fullHomeEnquirySchema]);
export type Enquiry = z.infer<typeof enquirySchema>;
