import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';

export class ServerTaskAppStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const table = new dynamodb.Table(this, 'TasksTable', {
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
    });

    // Create Task Lambda
    const createTaskLambda = new lambda.Function(this, 'CreateTaskHandler', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'createTask.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TASKS_TABLE_NAME: table.tableName,
      },
    });

    // Get Tasks Lambda
    const getTasksLambda = new lambda.Function(this, 'GetTasksHandler', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'getTasks.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TASKS_TABLE_NAME: table.tableName,
      },
    });

    // Grant both Lambdas full access to the DynamoDB table
    table.grantReadWriteData(createTaskLambda);
    table.grantReadWriteData(getTasksLambda);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ServerTaskApi', {
      restApiName: 'Task Service',
    });

    // /tasks resource
    const tasks = api.root.addResource('tasks');

    // POST /tasks -> createTaskLambda
    tasks.addMethod('POST', new apigateway.LambdaIntegration(createTaskLambda));

    // GET /tasks -> getTasksLambda
    tasks.addMethod('GET', new apigateway.LambdaIntegration(getTasksLambda));
  }
}
