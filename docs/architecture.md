# AWS and Authentication Architecture

## Component overview

![AWS architecture](aws-architecture.svg)

## Frontend hosting

The React build is uploaded to an S3 bucket. CloudFront serves that private
bucket through an origin access control and redirects browser traffic to HTTPS.

The frontend is responsible for:

- Rendering the sign-in and sign-up screens
- Obtaining a Clerk session JWT
- Calling the notes API
- Rendering loading and error states
- Sending note create, read, update, and delete requests

The frontend does not store notes and should not be considered the authorization
boundary.

## Clerk authentication

Clerk provides:

- User registration and sign-in
- Session management
- Refreshable browser authentication
- A Clerk user ID in the JWT `sub` claim

The frontend initializes Clerk with `VITE_CLERK_PUBLISHABLE_KEY` and obtains a
token with `getToken()`. It sends that token to API Gateway:

```http
Authorization: Bearer <clerk-jwt>
```

## API authorization

API Gateway uses an HTTP JWT authorizer configured with:

- Clerk issuer
- The `clerk-notiee-sync` audience

Before API Gateway invokes a Lambda, it validates the JWT issuer, audience,
signature, and expiration. Invalid or missing credentials are rejected.

## Lambda identity

The Lambda handlers call `verifyUserId(event)`. The helper reads:

```text
requestContext.authorizer.jwt.claims.sub
```

This is a server-derived Clerk user ID. Lambda handlers do not accept a user ID
from the frontend as the source of ownership.

## DynamoDB isolation

The `notieee_sync_db` table has this composite key:

```text
Partition key: userId
Sort key:      noteId
```

Consequently:

- Create stores a note under `claims.sub`
- Get-all queries notes for `claims.sub`
- Get-by-ID reads `claims.sub + noteId`
- Update reads and writes `claims.sub + noteId`
- Delete removes `claims.sub + noteId`

This limits every notes operation to the authenticated Clerk user.

## Request flow

```text
React
  -> Clerk getToken()
  -> HTTP Authorization bearer header
  -> API Gateway JWT authorizer
  -> Lambda
  -> Clerk sub claim
  -> DynamoDB userId + noteId
```

## Deployment pipeline

![CI/CD pipeline](cicd-pipeline.svg)
