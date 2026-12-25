
import express from "express";

import {
    createFeedback,
    getAllFeedback,
    getFeedbackById,
    updateFeedbackStatus,
    deleteFeedback
} from "../controllers/feedback.controller.js";

import { validateFeedback } from "../validations/feedback.validation.js";

const router = express.Router();

router.post("/", validateFeedback, createFeedback);

router.get("/", getAllFeedback);

router.get("/:id", getFeedbackById);

router.patch("/:id/status", updateFeedbackStatus);

router.delete("/:id", deleteFeedback);

export default router;
