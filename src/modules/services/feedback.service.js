
import Feedback from "../models/feedback.model.js";
import FeedbackError from "../responses/feedback.error.js";

export const createFeedbackService = async (data) => {
    const feedback = await Feedback.create(data);
    return feedback;
};

export const getAllFeedbackService = async (query) => {
    const {
        search,
        rating,
        isActive,
        sortBy = "createdAt",
        order = "desc",
        page = 1,
        limit = 10
    } = query;

    // Pagination
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));
    const skip = (currentPage - 1) * pageSize;

    // Filtering
    const filter = {};

    if (rating !== undefined) {
        const parsedRating = Number(rating);

        if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
            throw new Error("Rating must be an integer between 1 and 5");
        }

        filter.rating = parsedRating;
    }

    if (isActive !== undefined) {
        if (!["true", "false"].includes(isActive)) {
            throw new Error("isActive must be true or false");
        }

        filter.isActive = isActive === "true";
    }

    // Search
    if (search?.trim()) {
        const searchRegex = new RegExp(
            search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            "i"
        );

        filter.$or = [
            { name: searchRegex },
            { message: searchRegex }
        ];
    }

    // Sorting (whitelist allowed fields)
    const allowedSortFields = [
        "name",
        "rating",
        "createdAt",
        "updatedAt"
    ];

    const sortField = allowedSortFields.includes(sortBy)
        ? sortBy
        : "createdAt";

    const sortOrder = order === "asc" ? 1 : -1;

    const sort = {
        [sortField]: sortOrder,
        _id: -1
    };

    // Execute queries
    const [feedback, total] = await Promise.all([
        Feedback.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(pageSize)
            .lean(),

        Feedback.countDocuments(filter)
    ]);

    return {
        feedback,
        pagination: {
            total,
            page: currentPage,
            limit: pageSize,
            totalPages: Math.ceil(total / pageSize),
            hasNextPage: currentPage < Math.ceil(total / pageSize),
            hasPrevPage: currentPage > 1
        }
    };
};

export const getFeedbackByIdService = async (id) => {
    const feedback = await Feedback.findById(id);

    if (!feedback) {
        throw new FeedbackError("Feedback not found", 404);
    }

    return feedback;
};

export const updateFeedbackStatusService = async (id, isActive) => {
    const feedback = await Feedback.findByIdAndUpdate(
        id,
        { isActive },
        {
            new: true,
            runValidators: true
        }
    );

    if (!feedback) {
        throw new FeedbackError("Feedback not found", 404);
    }

    return feedback;
};

export const deleteFeedbackService = async (id) => {
    const feedback = await Feedback.findByIdAndDelete(id);

    if (!feedback) {
        throw new FeedbackError("Feedback not found", 404);
    }

    return feedback;
};
