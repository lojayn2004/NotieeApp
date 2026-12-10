import { Duration } from "aws-cdk-lib";
import {
  CorsHttpMethod,
  HttpApi,
  HttpMethod,
  HttpStage,
} from "aws-cdk-lib/aws-apigatewayv2";
import { HttpLambdaIntegration } from "aws-cdk-lib/aws-apigatewayv2-integrations";
import { Construct } from "constructs";
import { Function } from "aws-cdk-lib/aws-lambda";
import { HttpJwtAuthorizer } from "aws-cdk-lib/aws-apigatewayv2-authorizers";

type ApiGatewayProps = {
  createNoteFunction: Function;
  getNoteFunction: Function;
  deleteNoteFunction: Function;
  updateNoteFunction: Function;
  getAllNotesFunction: Function;
};

const JWT_ISSUER = "https://awaited-wahoo-2694.clerk.accounts.dev";
const JWT_AUDIENCE = ["clerk-notiee-sync"];

export class ApiGatewayLayer extends Construct {
  public readonly httpApiUrl: string;

  constructor(scope: Construct, id: string, props: ApiGatewayProps) {
    super(scope, id);

    const clerkAuthorizer = new HttpJwtAuthorizer( 
      "ClerkAuthorizer", JWT_ISSUER, {
      jwtAudience: JWT_AUDIENCE
      
    });

    const httpAPI = new HttpApi(this, "NotieeSyncHttpApi", {
      corsPreflight: {
        allowHeaders: ["Authorization", "Content-Type"],
        allowMethods: [
          CorsHttpMethod.GET,
          CorsHttpMethod.HEAD,
          CorsHttpMethod.OPTIONS,
          CorsHttpMethod.POST,
          CorsHttpMethod.PUT,
          CorsHttpMethod.DELETE,
        ],
        allowOrigins: ["*"],
        maxAge: Duration.days(1),
      },
      defaultAuthorizer: clerkAuthorizer
    });

    const routes = [
      {
        path: "/notes",
        method: HttpMethod.POST,
        function: props.createNoteFunction,
        name: "CreateNote",
      },
      {
        path: "/notes/{id}",
        method: HttpMethod.GET,
        function: props.getNoteFunction,
        name: "GetNote",
      },
      {
        path: "/notes/{id}",
        method: HttpMethod.PUT,
        function: props.updateNoteFunction,
        name: "UpdateNote",
      },
      {
        path: "/notes/{id}",
        method: HttpMethod.DELETE,
        function: props.deleteNoteFunction,
        name: "DeleteNote",
      },
      {
        path: "/notes",
        method: HttpMethod.GET,
        function: props.getAllNotesFunction,
        name: "GetAllNotes",
      },
    ];

    routes.forEach((r) => {
      httpAPI.addRoutes({
        path: r.path,
        methods: [r.method],
        integration: new HttpLambdaIntegration(r.name, r.function),

      });
    });

    const httpDeploymentStage = new HttpStage(
      this,
      "NotieeeHttpStageDeploymen",
      {
        httpApi: httpAPI,
        stageName: "production",
        autoDeploy: true,
      },
    );

    this.httpApiUrl = httpDeploymentStage.url;
  }
}
