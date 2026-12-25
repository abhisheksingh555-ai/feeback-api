
import {
    createFeedbackService,
    getAllFeedbackService,
    getFeedbackByIdService,
    updateFeedbackStatusService,
    deleteFeedbackService
} from "../services/feedback.service.js";

import { successResponse } from "../responses/feedback.response.js";

export const createFeedback = async (req, res, next) => {
    try {
        const feedback = await createFeedbackService(req.body);

        return successResponse(
            res,
            "Feedback submitted successfully",
            feedback,
            201
        );
    } catch (error) {
        next(error);
    }
};

export const getAllFeedback = async (req, res, next) => {
    try {
        const result = await getAllFeedbackService(
            res.locals.validatedQuery
        );

        return successResponse(
            res,
            "Feedback fetched successfully",
            result
        );
    } catch (error) {
        next(error);
    }
};

export const getFeedbackById = async (req, res, next) => {
    try {
        const feedback = await getFeedbackByIdService(req.params.id);

        return successResponse(
            res,
            "Feedback fetched successfully",
            feedback
        );
    } catch (error) {
        next(error);
    }
};

export const updateFeedbackStatus = async (req, res, next) => {
    try {
        const { isActive } = req.body;

        const feedback = await updateFeedbackStatusService(
            req.params.id,
            isActive
        );

        return successResponse(
            res,
            "Feedback status updated successfully",
            feedback
        );
    } catch (error) {
        next(error);
    }
};

export const deleteFeedback = async (req, res, next) => {
    try {
        await deleteFeedbackService(req.params.id);

        return successResponse(
            res,
            "Feedback deleted successfully"
        );
    } catch (error) {
        next(error);
    }
};
