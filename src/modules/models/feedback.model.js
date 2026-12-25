
import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "User name is required"],
            trim: true,
            minlength: 2,
            maxlength: 50
        },

        message: {
            type: String,
            required: [true, "Feedback message is required"],
            trim: true,
            maxlength: 1000
        },

        rating: {
            type: Number,
            required: [true, "Rating is required"],
            min: 1,
            max: 5
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;
