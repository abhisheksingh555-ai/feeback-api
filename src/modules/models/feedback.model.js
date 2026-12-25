import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "User name is required"],
            trim: true,
            minlength: [2, "Name must be at least 2 characters"],
            maxlength: [50, "Name cannot exceed 50 characters"]
        },

        message: {
            type: String,
            required: [true, "Feedback message is required"],
            trim: true,
            minlength: [3, "Message must be at least 3 characters"],
            maxlength: [1000, "Message cannot exceed 1000 characters"]
        },

        rating: {
            type: Number,
            required: [true, "Rating is required"],
            min: [1, "Rating must be at least 1"],
            max: [5, "Rating cannot exceed 5"],
            validate: {
                validator: Number.isInteger,
                message: "Rating must be an integer"
            }
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

// Indexes for filtering and sorting
feedbackSchema.index({ createdAt: -1 });
feedbackSchema.index({ rating: 1 });
feedbackSchema.index({ isActive: 1 });

// Export model
const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;