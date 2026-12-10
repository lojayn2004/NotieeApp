import { randomUUID } from "crypto";
import {  PutCommand } from "@aws-sdk/lib-dynamodb";
import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { verifyUserId } from "../utils/auth";
import { ValidationError } from "../utils/errors";
import { Note, NoteInput, noteScehma } from "../schema/note";
import { dynamoDb } from "../utils/dynamo";
import { ApiResponse } from "../utils/response";


export const handle: APIGatewayProxyHandlerV2 = async (event) => {
    try {
        const userId = verifyUserId(event);
        const tableName = process.env.NOTES_TABLE_NAME;
        
        if (!event.body) {
            throw new ValidationError("Request body is required.");
        }

        let bodyText: unknown;
        try {
            bodyText = JSON.parse(event.body);
        } catch {
            throw new ValidationError("Request body must be valid JSON.");
        }

        let result = noteScehma.safeParse(bodyText);
        if(result.error) {
            throw new ValidationError("Request body must be valid JSON.");
        }
        let body: NoteInput = result.data;
        const title = body.title;
        const content = body.content;
        const now = new Date().toISOString();
        const note: Note = {
            userId,
            noteId: randomUUID(),
            title,
            content,
            createdAt: now,
            updatedAt: now,
        };

        await dynamoDb.send(new PutCommand({
            TableName: tableName,
            Item: note,
            ConditionExpression: "attribute_not_exists(noteId)",
        }));

        return ApiResponse.success(note, 201);
    } catch (error) {
        return ApiResponse.fromError(error, "create note");
    }
};