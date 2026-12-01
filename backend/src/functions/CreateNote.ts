import { APIGatewayProxyHandlerV2 } from 'aws-lambda';

export const handle: APIGatewayProxyHandlerV2 = async (event) => {
    
    const context = event.requestContext;

    console.log("Request context:", context);

    return  {
        statusCode: 200,
        body: JSON.stringify({
            message: "Hello from lambda "
        })

    }
};