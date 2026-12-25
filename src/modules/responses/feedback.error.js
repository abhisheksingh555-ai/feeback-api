
class FeedbackError extends Error {
    constructor(message, statusCode = 500) {
        super(message);

        this.name = "FeedbackError";
        this.statusCode = statusCode;

        Error.captureStackTrace(this, this.constructor);
    }
}

export default FeedbackError;
