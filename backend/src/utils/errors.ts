export class AuthError extends Error {
    public readonly StatusCode: number = 401;

    constructor(message: string) {
        super(message);
        this.StatusCode = 401;
        this.name = "AuthError";
        Object.setPrototypeOf(this, AuthError.prototype);
    }
}

export class ValidationError extends Error {
    public readonly StatusCode: number = 400;

    constructor(message: string) {
        super(message);
        this.StatusCode = 400;
        this.name = "ValidationError";
        Object.setPrototypeOf(this, ValidationError.prototype);
    }
}

export class NotFoundError extends Error {
    public readonly StatusCode: number = 404;

    constructor(message: string = "Note not found.") {
        super(message);
        this.StatusCode = 404;
        this.name = "NotFoundError";
        Object.setPrototypeOf(this, NotFoundError.prototype);
    }
}