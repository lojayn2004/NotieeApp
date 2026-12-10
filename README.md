# NotieeApp

NotieeApp is a serverless notes application built with React, AWS CDK, AWS Lambda,
API Gateway, DynamoDB, and Clerk authentication.

This project was created as a learning exercise while following an AWS/serverless
playlist. It was further developed with AI as a learning and implementation
assistant: AI helped explain concepts, review implementation choices, refactor code,
and generate supporting documentation. Application code and AWS resources were
reviewed and deployed to understand how the system works rather than copied as a
finished solution.

## Features

- Clerk sign-up, sign-in, and sign-out
- Create, read, update, and delete notes
- Search notes
- API Gateway JWT authorization
- Per-user note isolation with DynamoDB
- AWS CDK infrastructure
- GitHub Actions build and deployment pipeline

## Architecture

![AWS architecture](docs/aws-architecture.svg)

The browser loads the React application from CloudFront, while CloudFront serves
the static build files from private Amazon S3 storage.

Clerk authenticates the user and provides a session JWT. The React application
passes that JWT to the HTTP API. API Gateway validates the token before invoking
the appropriate Lambda function.

The Lambdas read the Clerk `sub` claim, which identifies the authenticated user,
and use that value as the DynamoDB partition key. This separates one user's
notes from every other user's notes.

See [AWS and authentication architecture](docs/architecture.md) for the detailed
request flow.

## Tech stack

| Area | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router, Clerk |
| Backend | Node.js 22, AWS Lambda, Zod |
| API | Amazon API Gateway HTTP API and JWT authorizer |
| Database | Amazon DynamoDB |
| Authentication | Clerk |
| Hosting | Amazon S3 and CloudFront |
| Infrastructure | AWS CDK |
| Automation | GitHub Actions |

## Repository structure

```text
frontend/
  src/
    pages/       React pages
    icons/       Reusable SVG icon component
    services/    API and notes operations
    types/       Shared frontend types
backend/
  src/
    functions/   Lambda handlers
    schema/      Note input validation
    utils/       Authentication and response helpers
infrastructure/
  lib/
    constructs/  CDK frontend, API, Lambda, and DynamoDB constructs
.github/
  workflows/    Build and deployment pipeline
docs/
  aws-architecture.svg
  cicd-pipeline.svg
  architecture.md
```

## Authentication flow

1. `ClerkProvider` initializes Clerk in the browser.
2. Clerk's `SignIn` or `SignUp` component creates an authenticated session.
3. The frontend calls Clerk's `getToken()` method.
4. The frontend sends `Authorization: Bearer <JWT>` to API Gateway.
5. The API Gateway JWT authorizer validates the issuer and audience.
6. Lambda extracts the Clerk user ID from `claims.sub`.
7. DynamoDB reads or writes notes using that user ID and `noteId`.

The frontend hides authenticated actions for signed-out users, but API Gateway
and the Lambda identity checks are the real security boundaries.

## Local setup

### Requirements

- Node.js 22
- npm
- An AWS account
- AWS CDK
- A Clerk application

### Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_CLERK_PUBLISHABLE_KEY=<your-clerk-publishable-key>
VITE_CLERK_SIGN_IN_URL=/login
VITE_CLERK_SIGN_UP_URL=/signup
VITE_API_URL=<your-api-gateway-production-url>
```

Start the frontend:

```bash
npm run dev
```

Create the Clerk JWT template or API audience in Clerk so it matches the API
Gateway audience configured by the CDK stack.

### Backend

```bash
cd backend
npm install
npm run build
```

### Infrastructure

```bash
cd infrastructure
npm install
npm run build
npx cdk bootstrap
npx cdk deploy
```

After deployment, configure the frontend API URL with the `APiURl` CloudFormation
output and rebuild the frontend.

For AWS CLI setup, see [configure-aws.md](configure-aws.md).

## CI/CD pipeline

![GitHub Actions pipeline](docs/cicd-pipeline.svg)

The GitHub Actions workflow:

1. Checks out the repository.
2. Installs Node.js and dependencies.
3. Builds the frontend, backend, and CDK infrastructure.
4. Uploads frontend and CDK build artifacts.
5. Deploys from the `deploy` branch using AWS credentials stored as GitHub secrets.
6. Uses AWS CDK to deploy the frontend, API, Lambdas, and DynamoDB resources.

### GitHub configuration

Before using the `deploy` branch, configure these repository variables or
secrets:

| Name | Kind | Purpose |
| --- | --- | --- |
| `VITE_CLERK_PUBLISHABLE_KEY` | Variable or secret | Clerk browser publishable key |
| `AWS_ACCESS_KEY_ID` | Secret | AWS deployment access key |
| `AWS_SECRET_ACCESS_KEY` | Secret | AWS deployment secret key |
| `AWS_REGION` | Secret or variable | AWS deployment region |

`VITE_API_URL` is not normally required as a manually configured variable.
During the deploy job, CDK deploys the infrastructure and writes an
`APiURl` CloudFormation output. The workflow reads that output, rebuilds the
frontend with `VITE_API_URL=<deployment output>`, re-synthesizes the CDK app
after that frontend build, and redeploys the complete frontend bundle.

This two-step deployment is required because Vite replaces `VITE_*` values
while building JavaScript. The API URL cannot be read from a local
`frontend/.env` file on GitHub because `.env` files are intentionally ignored
by Git.

## API routes

| Method | Route | Lambda |
| --- | --- | --- |
| POST | `/notes` | CreateNote |
| GET | `/notes` | GetAllNotes |
| GET | `/notes/{id}` | GetNoteById |
| PUT | `/notes/{id}` | UpdateNote |
| DELETE | `/notes/{id}` | DeleteNote |

All routes require a valid Clerk JWT because API Gateway uses a default JWT
authorizer.

## DynamoDB data model

Table: `notieee_sync_db`

| Attribute | Key type |
| --- | --- |
| `userId` | Partition key |
| `noteId` | Sort key |

Example note:

```json
{
  "userId": "user_clerk_id",
  "noteId": "uuid",
  "title": "Study plan",
  "content": "Review serverless architecture.",
  "createdAt": "2026-12-10T12:00:00.000Z",
  "updatedAt": "2026-12-10T12:00:00.000Z"
}
```

## Security notes

- Never commit AWS secret access keys or Clerk secret keys.
- The Clerk publishable key and API URL are browser-safe configuration values.
- Restrict GitHub deployment credentials and AWS IAM permissions for production.
- Keep API Gateway JWT validation enabled for every notes route.
- Authorize note operations using the JWT-derived `sub` claim instead of a
  frontend-provided user ID.

## Learning goals

This repository demonstrates:

- Building a full-stack React application
- Creating serverless infrastructure with AWS CDK
- Integrating a third-party identity provider
- Applying JWT-based API authorization
- Designing DynamoDB partition and sort keys
- Deploying static frontend assets to S3 and CloudFront
- Automating builds and deployments with GitHub Actions
