import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { verifyUserId } from "../utils/auth";
import { AuthError } from "../utils/errors";

export const handle: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    const userId = verifyUserId(event);
    console.log("User ID:", userId);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "All notes retrieved successfully",
      }),
    };
  } catch (error) {
    if (error instanceof AuthError) {
      console.error("Error:", error.message);
      return {
        statusCode: error.StatusCode,
        body: JSON.stringify({
          message: error.message,
        }),
      };
    }

    console.error("Unexpected error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Internal server error",
      }),
    };
  }
};
