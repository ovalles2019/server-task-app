#!/bin/bash

echo "🚀 Server Task App - Deployment Script"
echo "======================================"

# Check if AWS CLI is configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS CLI not configured. Please run 'aws configure' first."
    exit 1
fi

echo "✅ AWS CLI configured"

# Check if CDK is installed
if ! command -v cdk &> /dev/null; then
    echo "❌ CDK CLI not found. Installing..."
    npm install -g aws-cdk
fi

echo "✅ CDK CLI ready"

# Deploy backend
echo ""
echo "🔧 Deploying Backend (CDK)..."
echo "==============================="

# Install dependencies
npm install

# Build TypeScript
npm run build

# Bootstrap CDK (if needed)
echo "Checking if CDK is bootstrapped..."
if ! cdk list &> /dev/null; then
    echo "Bootstrapping CDK..."
    cdk bootstrap
fi

# Deploy
echo "Deploying CDK stack..."
cdk deploy --require-approval never

if [ $? -eq 0 ]; then
    echo "✅ Backend deployed successfully!"
    
    # Get API Gateway URL from CDK output
    echo ""
    echo "📋 Backend Information:"
    echo "========================"
    cdk list
    echo ""
    echo "🔗 API Gateway URL will be shown above"
    echo "📝 Note this URL for frontend configuration"
    
else
    echo "❌ Backend deployment failed!"
    exit 1
fi

echo ""
echo "🌐 Frontend Deployment Instructions"
echo "=================================="
echo "1. Go to AWS Amplify Console: https://console.aws.amazon.com/amplify/"
echo "2. Click 'New app' → 'Host web app'"
echo "3. Connect your Git repository"
echo "4. Select the 'frontend' branch"
echo "5. Set environment variables:"
echo "   - REACT_APP_API_ENDPOINT: [Your API Gateway URL]"
echo "   - REACT_APP_AWS_REGION: [Your AWS Region]"
echo "6. Deploy!"
echo ""
echo "🎉 Your app will be available at: https://[app-id].amplifyapp.com"

echo ""
echo "📚 For detailed instructions, see README.md" 