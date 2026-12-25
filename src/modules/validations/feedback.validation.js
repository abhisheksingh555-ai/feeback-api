
import { z } from "zod";

export const createFeedbackSchema = z.object({
    name: z.string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(50, "Name cannot exceed 50 characters"),

    message: z.string()
        .trim()
        .min(1, "Message is required")
        .max(1000, "Message cannot exceed 1000 characters"),

    rating: z.number()
        .int("Rating must be an integer")
        .min(1, "Rating must be at least 1")
        .max(5, "Rating cannot exceed 5")
});

export const validateFeedback = (req, res, next) => {
    const result = createFeedbackSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: result.error.issues.map(issue => ({
                field: issue.path.join("."),
                message: issue.message
            }))
        });
    }

    req.body = result.data;
    next();
};



const feedbackQuerySchema = z.object({
    search: z.string().trim().optional(),

    rating: z.coerce.number()
        .int()
        .min(1)
        .max(5)
        .optional(),

    isActive: z.enum(["true", "false"]).optional(),

    sortBy: z.enum([
        "name",
        "rating",
        "createdAt",
        "updatedAt"
    ]).optional(),

    order: z.enum(["asc", "desc"]).optional(),

    page: z.coerce.number().int().min(1).optional(),

    limit: z.coerce.number().int().min(1).max(100).optional()
}).strict();

export const validateFeedbackQuery = (req, res, next) => {
    const result = feedbackQuerySchema.safeParse(req.query);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid query parameters",
            errors: result.error.flatten().fieldErrors
        });
    }

    res.locals.validatedQuery = result.data;

    next();
};
