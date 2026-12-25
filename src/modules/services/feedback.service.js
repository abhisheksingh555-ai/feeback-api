
import Feedback from "../models/feedback.model.js";
import FeedbackError from "../responses/feedback.error.js";

export const createFeedbackService = async (data) => {
    const feedback = await Feedback.create(data);
    return feedback;
};

export const getAllFeedbackService = async () => {
    return await Feedback.find().sort({ createdAt: -1 });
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
