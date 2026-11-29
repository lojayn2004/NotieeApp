import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import { FrontEndLayer } from './constructs/frontend';


export class InfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1. Frontend layer
    const frontEndLayer = new FrontEndLayer(this, 'FrontEndLayer');
    
    new cdk.CfnOutput(this, 'CloudFrontLayer', {
      value: frontEndLayer.deployedFrontUrl
    })
  }
}
