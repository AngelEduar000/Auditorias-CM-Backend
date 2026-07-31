export class AppError extends Error {
    statusCode;
    details;
    constructor(statusCode, message, details) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        this.name = 'AppError';
    }
}
export class NotFoundError extends AppError {
    constructor(message, details) {
        super(404, message, details);
        this.name = 'NotFoundError';
    }
}
export class ValidationError extends AppError {
    constructor(message, details) {
        super(400, message, details);
        this.name = 'ValidationError';
    }
}
