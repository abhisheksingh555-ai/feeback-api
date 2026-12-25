
import express from "express";
import feedbackRoutes from "../modules/routes/feedback.route.js";

const router = express.Router();

router.use("/feedback", feedbackRoutes);

export default router;
