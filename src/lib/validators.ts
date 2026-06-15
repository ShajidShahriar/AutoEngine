import { z } from "zod";


export const vehicleFilterSchema = z.object({
  search: z.string().optional(),
  category: z
    .enum(["Electric", "Luxury", "SUVs", "Performance"])
    .optional(),
  maxPrice: z.coerce
    .number()
    .positive("Max price must be positive")
    .optional(),
});

export type VehicleFilterInput = z.infer<typeof vehicleFilterSchema>;


export const reservationSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters")
    .trim(),
  email: z
    .string()
    .email("Invalid email address")
    .max(255, "Email must be at most 255 characters")
    .trim()
    .toLowerCase(),
  phone: z
    .string()
    .min(7, "Phone number must be at least 7 characters")
    .max(20, "Phone number must be at most 20 characters")
    .trim(),
  vehicleId: z
    .string()
    .min(1, "Vehicle ID is required"),
});

export type ReservationInput = z.infer<typeof reservationSchema>;


const ALLOWED_TIME_SLOTS = [
  "09:00 AM",
  "11:00 AM",
  "01:30 PM",
  "03:00 PM",
  "05:00 PM",
] as const;

export const testDriveSchema = z.object({
  vehicleId: z
    .string()
    .min(1, "Vehicle ID is required"),
  date: z
    .string()
    .min(1, "Date is required"),
  timeSlot: z
    .enum(ALLOWED_TIME_SLOTS, {
      errorMap: () => ({ message: "Invalid time slot selected" }),
    }),
  location: z
    .string()
    .min(1, "Location is required")
    .max(200, "Location must be at most 200 characters"),
});

export type TestDriveInput = z.infer<typeof testDriveSchema>;


const VEHICLE_CONDITIONS = ["Excellent", "Great", "Good", "Fair"] as const;

export const valuationSchema = z.object({
  make: z
    .string()
    .min(1, "Make is required")
    .max(50, "Make must be at most 50 characters")
    .trim(),
  model: z
    .string()
    .min(1, "Model is required")
    .max(80, "Model must be at most 80 characters")
    .trim(),
  year: z.coerce
    .number()
    .int("Year must be a whole number")
    .min(1990, "Year must be 1990 or later")
    .max(
      new Date().getFullYear() + 1,
      `Year cannot exceed ${new Date().getFullYear() + 1}`
    ),
  mileage: z.coerce
    .number()
    .int("Mileage must be a whole number")
    .min(0, "Mileage cannot be negative")
    .max(500000, "Mileage cannot exceed 500,000"),
  condition: z.enum(VEHICLE_CONDITIONS, {
    errorMap: () => ({ message: "Invalid condition. Must be one of: Excellent, Great, Good, Fair" }),
  }),
  plate: z
    .string()
    .max(15, "Plate must be at most 15 characters")
    .optional()
    .or(z.literal("")),
  state: z
    .string()
    .max(5, "State code must be at most 5 characters")
    .optional()
    .or(z.literal("")),
});

export type ValuationInput = z.infer<typeof valuationSchema>;


export const newsletterSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .max(255, "Email must be at most 255 characters")
    .trim()
    .toLowerCase(),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;


//zod stuffs 
export function formatZodErrors(
  error: z.ZodError
): Record<string, string[]> {
  const formatted: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const path = issue.path.join(".") || "_root";
    if (!formatted[path]) {
      formatted[path] = [];
    }
    formatted[path].push(issue.message);
  }

  return formatted;
}
