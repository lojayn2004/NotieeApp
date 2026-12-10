import {  GetCommand } from "@aws-sdk/lib-dynamodb";
import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { verifyUserId } from "../utils/auth";
import { NotFoundError, ValidationError } from "../utils/errors";
import { dynamoDb } from "../utils/dynamo";
import { ApiResponse } from "../utils/response";



export const handle: APIGatewayProxyHandlerV2 = async (event) => {
    try {
        const userId = verifyUserId(event);
        const noteId = event.pathParameters?.id?.trim();
        if (!noteId) {
            throw new ValidationError("Note ID is required.");
        }

        const tableName = process.env.NOTES_TABLE_NAME;
        if (!tableName) {
            throw new Error("NOTES_TABLE_NAME is not configured.");
        }

        const result = await dynamoDb.send(new GetCommand({
            TableName: tableName,
            Key: { userId, noteId },
        }));

        if (!result.Item) {
            throw new NotFoundError();
        }

        return ApiResponse.success(result.Item);
    } catch (error) {
        return ApiResponse.fromError(error, "get note");
    }
};