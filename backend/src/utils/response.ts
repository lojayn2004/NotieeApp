import { APIGatewayProxyResultV2 } from "aws-lambda";
import { AuthError, NotFoundError, ValidationError } from "./errors";

type LambdaResponse = APIGatewayProxyResultV2;

const errorResponse = (statusCode: number, message: string): LambdaResponse => ({
    statusCode,
    body: JSON.stringify({ message }),
});

export const ApiResponse = {
    success(data: unknown, statusCode = 200): LambdaResponse {
        return {
            statusCode,
            body: JSON.stringify(data),
        };
    },

    error: errorResponse,

    fromError(error: unknown, operation: string): LambdaResponse {
        if (
            error instanceof AuthError ||
            error instanceof ValidationError ||
            error instanceof NotFoundError
        ) {
            return errorResponse(error.StatusCode, error.message);
        }

        console.error(`Failed to ${operation}:`, error);
        return errorResponse(500, "Internal server error");
    },
};