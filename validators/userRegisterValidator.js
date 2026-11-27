
import { z } from "zod";

export const userValidator = z.object({
    firstName: z.string()
        .min(3, "First name must be at least 3 characters")
        .max(20, "First name cannot exceed 20 characters"),

    lastName: z.string()
        .min(3, "Last name must be at least 3 characters")
        .max(20, "Last name cannot exceed 20 characters")
        .optional(),

    email: z.string()
        .trim()
        .toLowerCase()
        .email("Invalid email address"),

    age: z.number()
        .min(6, "Age must be at least 6")
        .max(80, "Age cannot exceed 80")
        .optional(),

    role: z.enum(["user", "admin"])
        .default("user"),

    problemSolved: z.array(z.string())
        .optional(),

    password: z.string()
        .min(1, "Password is required"),
});
