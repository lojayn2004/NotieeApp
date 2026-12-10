
import { DeleteCommand } from "@aws-sdk/lib-dynamodb";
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


        try {
            await dynamoDb.send(new DeleteCommand({
                TableName: tableName,
                Key: { userId, noteId },
                ConditionExpression: "attribute_exists(noteId)",
            }));
        } catch (error) {
            if (error instanceof Error && error.name === "ConditionalCheckFailedException") {
                throw new NotFoundError();
            }
            throw error;
        }

        return ApiResponse.success({ message: "Note deleted successfully." });
    } catch (error) {
        return ApiResponse.fromError(error, "delete note");
    }
};