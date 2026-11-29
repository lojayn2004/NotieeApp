import { RemovalPolicy } from "aws-cdk-lib";
import { AllowedMethods, CachePolicy, Distribution, ViewerProtocolPolicy } from "aws-cdk-lib/aws-cloudfront";
import { S3BucketOrigin } from "aws-cdk-lib/aws-cloudfront-origins";
import { BlockPublicAccess, Bucket } from "aws-cdk-lib/aws-s3";
import { BucketDeployment, Source } from "aws-cdk-lib/aws-s3-deployment";
import { Construct } from "constructs";
import path from "path";

// cloud front and s3 bucket
export class FrontEndLayer extends Construct {
    public readonly deployedFrontUrl : string;

    constructor(scope: Construct, id: string) {
        super(scope, id);

        // S3 bucket
        const websiteBucket = new Bucket(this, 'FrontendBucket', {
           websiteIndexDocument: 'index.html',
           websiteErrorDocument: 'index.html',
           removalPolicy: RemovalPolicy.DESTROY,
           autoDeleteObjects: true,
           publicReadAccess: false,
           blockPublicAccess: BlockPublicAccess.BLOCK_ALL

        });

        // cloud front 
        const distribution = new Distribution(this, 'FrontendDistribution', {
           defaultRootObject: 'index.html',
           defaultBehavior: {
              origin: S3BucketOrigin.withOriginAccessControl(websiteBucket),
              viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
              allowedMethods: AllowedMethods.ALLOW_GET_HEAD_OPTIONS,
              cachePolicy: CachePolicy.CACHING_OPTIMIZED
           }
        });

        // deployment frontend 
        const frontendPath = path.join(__dirname,"..", "..", "..", "frontend", "dist");
        new BucketDeployment(this, 'FrontendDeployment', {
            sources: [Source.asset(frontendPath)],
            destinationBucket: websiteBucket,
            distribution,
            distributionPaths: ['/*']

        })

        this.deployedFrontUrl = `https://${distribution.distributionDomainName}`;
        
    }

}