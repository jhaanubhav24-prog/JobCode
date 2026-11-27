import { z } from "zod"

export const userLoginValidator = z.object({
    email: z.string()
        .trim()
        .toLowerCase()
        .email("Invalid email address"),

    password: z.string()
        .min(1, "Password is required"),
})