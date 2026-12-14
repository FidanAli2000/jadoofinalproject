import { z } from "zod";

export const emailSchema = z.string().trim().toLowerCase().email("Enter a valid email address").max(254);

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Use 72 characters or fewer")
  .regex(/[A-Za-z]/, "Include at least one letter")
  .regex(/[0-9]/, "Include at least one number");

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name").max(80),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don't match",
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password").max(72),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+0-9 ()-]*$/, "Use digits, spaces and + ( ) - only")
    .optional()
    .or(z.literal("")),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don't match",
  });

export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");

export const bookingSchema = z.object({
  packageId: z.string().uuid(),
  departureDate: isoDate,
  travelers: z.coerce.number().int().min(1, "At least 1 traveller").max(10, "Up to 10 travellers per booking"),
  contactName: z.string().trim().min(2, "Enter the lead traveller's name").max(80),
  contactPhone: z
    .string()
    .trim()
    .min(6, "Enter a phone number")
    .max(30)
    .regex(/^[+0-9 ()-]+$/, "Use digits, spaces and + ( ) - only"),
  notes: z.string().trim().max(500, "Keep notes under 500 characters").optional().or(z.literal("")),
});

export const searchSchema = z.object({
  q: z.string().trim().max(80).optional().catch(undefined),
  destination: z.string().trim().max(80).optional().catch(undefined),
  category: z.string().trim().max(80).optional().catch(undefined),
  date: isoDate.optional().catch(undefined),
  travelers: z.coerce.number().int().min(1).max(10).optional().catch(undefined),
});

export const subscribeSchema = z.object({ email: emailSchema });

export const destinationAdminSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
  country: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(10).max(300),
  description: z.string().trim().min(20).max(4000),
  image: z
    .string()
    .trim()
    .regex(/^\/images\/[\w.-]+\.(png|jpe?g|webp|avif)$/i, "Use an image path from /public/images, e.g. /images/rome.png"),
  bestSeason: z.string().trim().min(2).max(80),
  rating: z.coerce.number().min(0).max(5),
  featured: z.coerce.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export const packageAdminSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
  destinationId: z.string().uuid("Choose a destination"),
  categoryId: z.string().uuid().optional().or(z.literal("")),
  description: z.string().trim().min(20).max(2000),
  durationDays: z.coerce.number().int().min(1).max(90),
  price: z.coerce.number().int().min(1).max(1_000_000),
  seatsPerDeparture: z.coerce.number().int().min(1).max(500),
  departures: z
    .string()
    .trim()
    .transform((v) =>
      v
        .split(/[\s,]+/)
        .map((d) => d.trim())
        .filter(Boolean),
    )
    .pipe(z.array(isoDate).min(1, "Add at least one departure date"))
    .transform((arr) => [...new Set(arr)].sort().join(",")),
  includes: z.string().trim().min(2).max(1000),
  active: z.coerce.boolean(),
});

export type FieldErrors = Record<string, string[] | undefined>;

export type FormState = {
  ok?: boolean;
  message?: string;
  errors?: FieldErrors;
  values?: Record<string, string>;
};

export const AVATAR_MAX_BYTES = 400_000;

export const avatarSchema = z
  .string()
  .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/, "Upload a JPG, PNG or WebP image")
  .max(Math.ceil((AVATAR_MAX_BYTES * 4) / 3) + 40, "Image is too large");
