import {  GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { verifyUserId } from "../utils/auth";
import { NotFoundError, ValidationError } from "../utils/errors";
import { dynamoDb } from "../utils/dynamo";
import { ApiResponse } from "../utils/response";


const validateText = (
    value: unknown,
    field: "title" | "content",
    maxLength: number,
): string => {
    if (typeof value !== "string") {
        throw new ValidationError(`${field} must be a string.`);
    }

    const text = value.trim();
    if (!text) {
        throw new ValidationError(`${field} is required.`);
    }
    if (text.length > maxLength) {
        throw new ValidationError(`${field} must be ${maxLength} characters or fewer.`);
    }

    return text;
};

export const handle: APIGatewayProxyHandlerV2 = async (event) => {
    try {
        const userId = verifyUserId(event);
        const noteId = event.pathParameters?.id?.trim();
        if (!noteId) {
            throw new ValidationError("Note ID is required.");
        }
        if (!event.body) {
            throw new ValidationError("Request body is required.");
        }

        let body: Record<string, unknown>;
        try {
            body = JSON.parse(event.body);
        } catch {
            throw new ValidationError("Request body must be valid JSON.");
        }
        if (typeof body !== "object" || body === null || Array.isArray(body)) {
            throw new ValidationError("Request body must be a JSON object.");
        }

        const title = validateText(body.title, "title", 200);
        const content = validateText(body.content, "content", 10000);

        const tableName = process.env.NOTES_TABLE_NAME;
        if (!tableName) {
            throw new Error("NOTES_TABLE_NAME is not configured.");
        }

        const existing = await dynamoDb.send(new GetCommand({
            TableName: tableName,
            Key: { userId, noteId },
        }));

        if (!existing.Item) {
            throw new NotFoundError();
        }

        const updatedNote = {
            ...existing.Item,
            title,
            content,
            updatedAt: new Date().toISOString(),
        };

        await dynamoDb.send(new PutCommand({
            TableName: tableName,
            Item: updatedNote,
        }));

        return ApiResponse.success(updatedNote);
    } catch (error) {
        return ApiResponse.fromError(error, "update note");
    }
};