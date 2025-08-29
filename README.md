# 🚀 Server Task App

A full-stack task management application built with AWS CDK (backend) and React (frontend), ready for deployment on AWS.

## 🏗️ Architecture

- **Backend**: AWS CDK with Lambda, API Gateway, and DynamoDB
- **Frontend**: React with AWS Amplify UI components
- **Authentication**: AWS Cognito (integrated)
- **Deployment**: CDK for backend, Amplify for frontend

## 📁 Project Structure

```
server-task-app/
├── bin/                    # CDK app entry point
├── lib/                    # CDK stack definitions
├── lambda/                 # Lambda function code
├── frontend/              # React frontend application
├── test/                   # CDK tests
└── cdk.json              # CDK configuration
```

## 🚀 Quick Start

### Prerequisites

1. **AWS CLI** configured with appropriate permissions
2. **Node.js** 18+ and npm
3. **AWS CDK** CLI installed globally: `npm install -g aws-cdk`

### 1. Deploy Backend (CDK)

```bash
# Install dependencies
npm install

# Bootstrap CDK (first time only)
cdk bootstrap

# Deploy the stack
cdk deploy

# Note the API Gateway URL from the output
```

### 2. Deploy Frontend (Amplify)

```bash
cd frontend

# Install dependencies
npm install

# Build locally to test
npm run build

# Deploy to Amplify (see detailed instructions below)
```

## 🔧 Backend Deployment (CDK)

### What Gets Deployed

- **DynamoDB Table**: `TasksTable` for storing task data
- **Lambda Functions**: 
  - `CreateTaskHandler` - POST /tasks
  - `GetTasksHandler` - GET /tasks
- **API Gateway**: REST API with CORS enabled
- **IAM Roles**: Proper permissions for Lambda → DynamoDB

### Deployment Commands

```bash
# Deploy to default account/region
cdk deploy

# Deploy to specific profile
cdk deploy --profile your-profile

# Deploy to specific region
cdk deploy --context region=us-west-2

# View what will be deployed
cdk diff

# Destroy the stack (cleanup)
cdk destroy
```

### Environment Variables

After deployment, you'll get:
- API Gateway URL
- DynamoDB Table Name
- Lambda Function ARNs

## 🌐 Frontend Deployment (Amplify)

### Option 1: Amplify Console (Recommended)

1. **Connect Repository:**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Connect your Git repository
   - Select the `frontend` branch

2. **Configure Build:**
   - Amplify auto-detects React app
   - `amplify.yml` is pre-configured

3. **Set Environment Variables:**
   ```
   REACT_APP_API_ENDPOINT=https://your-api-gateway-url.execute-api.us-east-1.amazonaws.com/prod
   REACT_APP_AWS_REGION=us-east-1
   ```

4. **Deploy:**
   - Amplify builds and deploys automatically
   - Get URL like: `https://main.abc123.amplifyapp.com`

### Option 2: Amplify CLI

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Configure Amplify
amplify configure

# Initialize in frontend directory
cd frontend
amplify init

# Add hosting
amplify add hosting

# Publish
amplify publish
```

## 🔐 Authentication Setup (Optional)

To enable user authentication:

1. **Add Cognito to CDK Stack:**
   ```typescript
   // In lib/server-task-app-stack.ts
   const userPool = new cognito.UserPool(this, 'TaskUserPool', {
     userPoolName: 'TaskAppUsers',
     selfSignUpEnabled: true,
     signInAliases: {
       email: true
     }
   });
   ```

2. **Update Frontend Config:**
   ```typescript
   // In frontend/src/amplifyconfiguration.ts
   Auth: {
     Cognito: {
       userPoolId: 'your-user-pool-id',
       userPoolClientId: 'your-user-pool-client-id'
     }
   }
   ```

## 📱 Local Development

### Backend
```bash
# Watch for changes
npm run watch

# Run tests
npm test

# CDK commands
npm run cdk
```

### Frontend
```bash
cd frontend

# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 🔍 Testing

```bash
# Backend tests
npm test

# Frontend tests
cd frontend && npm test

# CDK tests
npm run test:cdk
```

## 🚨 Troubleshooting

### Common Issues

1. **CDK Bootstrap Required:**
   ```bash
   cdk bootstrap aws://ACCOUNT-NUMBER/REGION
   ```

2. **Lambda Cold Start:**
   - Consider using provisioned concurrency
   - Optimize Lambda package size

3. **CORS Issues:**
   - API Gateway CORS is enabled in CDK stack
   - Check browser console for CORS errors

4. **Amplify Build Fails:**
   - Verify `amplify.yml` configuration
   - Check Node.js version compatibility

### Debug Commands

```bash
# CDK debugging
cdk synth --debug

# Lambda testing
aws lambda invoke --function-name YourFunctionName response.json

# API Gateway testing
curl -X POST https://your-api-url/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task"}'
```

## 📊 Monitoring & Logs

- **CloudWatch**: Lambda function logs and metrics
- **X-Ray**: Request tracing (if enabled)
- **Amplify Console**: Frontend build and deployment logs

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - run: cdk deploy --require-approval never

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd frontend && npm install
      - run: cd frontend && npm run build
      # Amplify auto-deploys on push
```

## 📚 Resources

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [React Documentation](https://reactjs.org/)
- [AWS Lambda Best Practices](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.
