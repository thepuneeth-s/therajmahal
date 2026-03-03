import { z } from "zod";

// ==================
// Auth Validators
// ==================
export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().email("Please enter a valid email address"),
    phone: z
      .string()
      .regex(/^(\+91)?[6-9]\d{9}$/, "Please enter a valid Indian phone number")
      .optional()
      .or(z.literal("")),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

// ==================
// Booking Validators
// ==================
export const bookingSchema = z
  .object({
    roomId: z.string().uuid("Invalid room selection"),
    checkIn: z.string().refine((d) => !isNaN(Date.parse(d)), "Invalid check-in date"),
    checkOut: z.string().refine((d) => !isNaN(Date.parse(d)), "Invalid check-out date"),
    guests: z.number().int().min(1, "At least 1 guest").max(10, "Maximum 10 guests"),
    guestName: z.string().min(2, "Name is required"),
    guestEmail: z.string().email("Valid email is required"),
    guestPhone: z.string().optional(),
    specialRequests: z.string().max(500).optional(),
    extras: z.array(z.string()).optional(),
  })
  .refine(
    (data) => new Date(data.checkOut) > new Date(data.checkIn),
    { message: "Check-out must be after check-in", path: ["checkOut"] }
  )
  .refine(
    (data) => new Date(data.checkIn) >= new Date(new Date().toDateString()),
    { message: "Check-in cannot be in the past", path: ["checkIn"] }
  );

// ==================
// Profile Validators
// ==================
export const profileSchema = z.object({
  fullName: z.string().min(2).max(100).optional(),
  phone: z
    .string()
    .regex(/^(\+91)?[6-9]\d{9}$/, "Invalid phone number")
    .optional()
    .or(z.literal("")),
  dateOfBirth: z.string().optional(),
  nationality: z.string().max(50).optional(),
  address: z.string().max(200).optional(),
  city: z.string().max(50).optional(),
  state: z.string().max(50).optional(),
  country: z.string().max(50).optional(),
  zipCode: z.string().max(10).optional(),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(6),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number"),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  });

// ==================
// Review Validators
// ==================
export const reviewSchema = z.object({
  bookingId: z.string().uuid().optional(),
  roomId: z.string().uuid("Room is required"),
  rating: z.number().int().min(1, "Rating is required").max(5),
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  comment: z.string().min(10, "Review must be at least 10 characters").max(1000),
});

// ==================
// Contact Validators
// ==================
export const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  inquiryType: z.string().optional(),
  subject: z.string().min(3, "Subject is required").max(200),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

// ==================
// Admin Validators
// ==================
export const roomSchema = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(2).max(100),
  type: z.enum(["standard", "deluxe", "premium", "suite", "presidential"]),
  description: z.string().min(10).max(2000),
  shortDescription: z.string().max(200).optional(),
  basePrice: z.number().positive("Price must be positive"),
  weekendPrice: z.number().positive().optional(),
  capacity: z.number().int().min(1).max(10),
  sizeSqft: z.number().int().positive().optional(),
  bedType: z.string().optional(),
  floor: z.number().int().optional(),
  view: z.string().optional(),
  status: z.enum(["available", "occupied", "maintenance", "reserved"]).optional(),
  amenities: z.array(z.string()).optional(),
  features: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
});

// ==================
// Helper: validate & return parsed data or errors
// ==================
export function validate(schema, data) {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return {
    success: false,
    errors: result.error.flatten().fieldErrors,
  };
}
