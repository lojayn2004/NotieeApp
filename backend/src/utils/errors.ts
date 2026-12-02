export class AuthError extends Error {

    public readonly StatusCode: number = 401;
    constructor(message: string) {
        super(message);
        this.StatusCode = 401;
        this.name = "AuthError";
        Object.setPrototypeOf(this, AuthError.prototype);
    }
}