const { v4: uuidv4 } = require('uuid');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient();
const dynamo = DynamoDBDocumentClient.from(client);



exports.handler = async (event) => {
  console.log("EVENT RECEIVED ✅", event);
  console.log("ENV VAR ✅ TASKS_TABLE_NAME:", process.env.TASKS_TABLE_NAME);

  try {
    const body = JSON.parse(event.body);

    const task = {
      id: uuidv4(),
      title: body.title,
      description: body.description,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    await dynamo.send(new PutCommand({
        TableName: process.env.TASKS_TABLE_NAME,
        Item: task,
      }));
      

    return {
      statusCode: 201,
      body: JSON.stringify(task),
    };
  } catch (err) {
    console.error("ERROR:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal server error" }),
    };
  }
};

