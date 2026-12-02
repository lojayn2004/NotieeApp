import { APIGatewayProxyEventV2 } from "aws-lambda";
import { AuthError } from "./errors";

type HttpApiEventContext = {
    authorizer?: {
        jwt?: {
            claims?: {
                sub?: string;

            }
        }
    }
}




export const verifyUserId = (event: APIGatewayProxyEventV2): string => {
    const context = event.requestContext as HttpApiEventContext;

    const claims = context.authorizer?.jwt?.claims;
    if(!(claims && claims.sub)) {
        throw new AuthError("User ID not found in the request context.");
    }
    return claims?.sub;
}