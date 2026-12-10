import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import {  QueryCommand } from "@aws-sdk/lib-dynamodb";
import { verifyUserId } from "../utils/auth";
import { dynamoDb } from "../utils/dynamo";
import { ApiResponse } from "../utils/response";


export const handle: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    const userId = verifyUserId(event);
    const tableName = process.env.NOTES_TABLE_NAME;
    if (!tableName) {
      throw new Error("NOTES_TABLE_NAME is not configured.");
    }

    const result = await dynamoDb.send(new QueryCommand({
      TableName: tableName,
      KeyConditionExpression: "userId = :userId",
      ExpressionAttributeValues: { ":userId": userId },
      ScanIndexForward: false,
    }));

    const notes = (result.Items ?? []).sort((a, b) =>
      String(b.updatedAt ?? "").localeCompare(String(a.updatedAt ?? "")),
    );

    return ApiResponse.success({ notes });
  } catch (error) {
    return ApiResponse.fromError(error, "get all notes");
  }
};
