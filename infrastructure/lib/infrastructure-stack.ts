import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import { FrontEndLayer } from './constructs/frontend';
import { LambdaLayer } from './constructs/lambda';
import { ApiGatewayLayer } from './constructs/apigateway';
import { DataLayer } from './constructs/data-layer';


export class InfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1. Frontend layer
    const frontEndLayer = new FrontEndLayer(this, 'FrontEndLayer');

     var dataLayer = new DataLayer(this, 'DataLayer');
    
    // 2. Lambda Function Layers
    const lambdaLayer = new LambdaLayer(this, 'LambdaLayer',{
      notesTable: dataLayer.NotesTable  
    });


   // 3. Api Gateway Layer
   const apiGatewayLayer = new ApiGatewayLayer(this, 'ApiGatewayLayer', {
      createNoteFunction: lambdaLayer.createNoteFunction,
      getNoteFunction: lambdaLayer.getNoteByIdFunction,
      deleteNoteFunction: lambdaLayer.deleteNoteFunction,
      updateNoteFunction: lambdaLayer.updateNoteFunction,
      getAllNotesFunction: lambdaLayer.getAllNotesFunction
   });

   

    // outputs
    new cdk.CfnOutput(this, 'CloudFrontLayer', {
      value: frontEndLayer.deployedFrontUrl
    })


    new cdk.CfnOutput(this, 'APiURl', {
      value: apiGatewayLayer.httpApiUrl
    })
  }
}
