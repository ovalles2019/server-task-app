# 🚀 AWS Amplify Deployment Guide

This guide will walk you through deploying your Server Task App to AWS Amplify.

## 🎯 What We've Built

✅ **Backend Ready**: CDK stack with Lambda, API Gateway, and DynamoDB  
✅ **Frontend Ready**: React app with beautiful UI and Amplify integration  
✅ **Configuration**: All necessary files for Amplify deployment  
✅ **Documentation**: Complete setup and deployment instructions  

## 🚀 Quick Deployment Steps

### Step 1: Deploy Backend (CDK)

```bash
# Run the deployment script
./deploy.sh

# Or manually:
npm install
npm run build
cdk bootstrap  # First time only
cdk deploy
```

**Important**: Note the API Gateway URL from the CDK output!

### Step 2: Deploy Frontend (Amplify)

1. **Go to AWS Amplify Console**
   - Visit: https://console.aws.amazon.com/amplify/
   - Click "New app" → "Host web app"

2. **Connect Repository**
   - Choose your Git provider (GitHub, GitLab, etc.)
   - Select your repository
   - Choose the `frontend` branch

3. **Configure Build**
   - Amplify auto-detects React app
   - Build settings are pre-configured in `amplify.yml`

4. **Set Environment Variables**
   ```
   REACT_APP_API_ENDPOINT=https://your-api-gateway-url.execute-api.us-east-1.amazonaws.com/prod
   REACT_APP_AWS_REGION=us-east-1
   ```

5. **Deploy**
   - Click "Save and deploy"
   - Wait for build to complete
   - Get your app URL!

## 🔧 Configuration Files

Your project now includes:

- **`amplify.yml`**: Build configuration for Amplify
- **`src/amplifyconfiguration.ts`**: Amplify settings
- **`env.example`**: Environment variables template
- **`deploy.sh`**: Automated deployment script

## 🌐 What You'll Get

After deployment:
- **Backend**: API Gateway + Lambda + DynamoDB
- **Frontend**: https://your-app-id.amplifyapp.com
- **API**: RESTful endpoints for task management
- **Database**: Persistent task storage

## 🔐 Authentication (Optional)

To enable user login:

1. **Add Cognito to CDK Stack** (see README.md)
2. **Update frontend config** with Cognito details
3. **Users can sign up/login** through the app

## 📱 Testing Your App

1. **Local Testing**: `cd frontend && npm start`
2. **API Testing**: Use the API Gateway URL with tools like Postman
3. **Production**: Visit your Amplify app URL

## 🚨 Troubleshooting

### Common Issues

- **Build Fails**: Check `amplify.yml` and Node.js version
- **API Errors**: Verify API Gateway URL and region
- **CORS Issues**: API Gateway CORS is enabled in CDK stack

### Debug Commands

```bash
# Test backend locally
cdk synth --debug

# Test frontend build
cd frontend && npm run build

# Check Amplify logs
# Go to Amplify Console → App → Builds → View logs
```

## 🎉 Success!

Once deployed, you'll have:
- A fully functional task management app
- Scalable AWS backend
- Beautiful, responsive frontend
- Automatic deployments on code changes

## 📚 Next Steps

1. **Customize**: Modify the UI and add features
2. **Monitor**: Use CloudWatch and Amplify Console
3. **Scale**: Add more Lambda functions and API endpoints
4. **Secure**: Implement proper authentication and authorization

## 🆘 Need Help?

- Check the main `README.md` for detailed instructions
- Review AWS Amplify documentation
- Check CloudWatch logs for backend issues
- Check Amplify Console for frontend build issues

---

**Happy Deploying! 🚀** 