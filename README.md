# ☁️ AWS Serverless Student Management System Using Lambda, API Gateway, DynamoDB & S3

## 📌 Project Overview

This project demonstrates the development and deployment of a **serverless Student Management System using Amazon Web Services (AWS)**.

The application allows users to add student information and retrieve student records through a web-based interface. It uses AWS managed services to handle frontend hosting, API requests, backend execution, database storage, and access permissions.

The architecture follows a serverless approach, eliminating the need to provision and maintain traditional web servers such as EC2 instances.

The frontend is hosted using **Amazon S3 Static Website Hosting**. User requests are sent to **Amazon API Gateway**, which invokes **AWS Lambda functions** to process student data. The records are stored and retrieved from **Amazon DynamoDB**.

AWS IAM manages permissions between the services and controls access to AWS resources.

This project provides practical experience with serverless architecture, cloud application deployment, API integration, NoSQL databases, IAM permissions, and troubleshooting AWS services.

---

## 🎯 Project Objectives

- Build and deploy a serverless web application using AWS.
- Host a static frontend using Amazon S3.
- Create REST API endpoints using Amazon API Gateway.
- Implement backend logic using AWS Lambda.
- Store and retrieve student information using Amazon DynamoDB.
- Configure IAM roles and permissions for secure AWS service access.
- Integrate the frontend with backend APIs using JavaScript.
- Configure CORS to enable communication between the frontend and API.
- Understand event-driven and serverless application architecture.
- Learn how different AWS services communicate with each other.

---

## 🏗️ Project Architecture

The application follows a serverless architecture with separate frontend, application, and database layers.

```text
                  User / Browser
                        |
                        |
                        v
                Frontend Web Interface
                        |
                        v
                Amazon S3 Bucket
                Static Website Hosting
                        |
                        |
                 JavaScript API Calls
                        |
                        v
                 Amazon API Gateway
                        |
              -----------------------
              |                     |
              v                     v
          GET Method            POST Method
              |                     |
              v                     v
         AWS Lambda             AWS Lambda
         GET Function           POST Function
              |                     |
              -----------------------
                        |
                        v
                 Amazon DynamoDB
                  studentData
                        |
                        v
                Student Information
```

### 🔄 Architecture Workflow

1. The user opens the Student Management System through the S3 static website endpoint.
2. The frontend displays the student management interface.
3. The user enters student information into the form.
4. JavaScript sends an HTTP POST request to API Gateway.
5. API Gateway invokes the corresponding Lambda function.
6. The Lambda function processes the request and stores the student record in DynamoDB.
7. When the user requests student records, the frontend sends an HTTP GET request.
8. API Gateway invokes the GET Lambda function.
9. The Lambda function retrieves student records from DynamoDB.
10. The response is returned through API Gateway to the frontend.
11. JavaScript displays the retrieved records in the application interface.

---

## 🧰 AWS Services and Technologies Used

| Service / Technology | Purpose |
|---|---|
| Amazon S3 | Static website hosting |
| Amazon API Gateway | Creates and manages HTTP API endpoints |
| AWS Lambda | Executes backend application logic |
| Amazon DynamoDB | Stores student information |
| AWS IAM | Manages access permissions and roles |
| Python | Backend Lambda function implementation |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | API integration and dynamic frontend functionality |
| AWS Management Console | AWS resource configuration |
| Ubuntu/Linux | Cloud learning and command-line environment |

---

## 🧩 Understanding the AWS Services

### 1. Amazon S3 – Static Website Hosting

Amazon S3 is an object storage service used to store and retrieve files.

In this project, S3 is used to host the frontend application.

The frontend files are uploaded to an S3 bucket, and static website hosting is configured to make the application accessible through a website endpoint.

**Responsibilities:**

- Store HTML, CSS, and JavaScript files.
- Host the frontend application.
- Provide access to static website content.
- Allow the frontend to communicate with API Gateway.

**Important concepts learned:**

- S3 buckets and objects.
- Static website hosting.
- Bucket configuration.
- Website endpoint.
- Bucket permissions.
- CORS configuration.

### 2. Amazon API Gateway – API Management

Amazon API Gateway acts as the entry point between the frontend and backend Lambda functions.

It receives HTTP requests from the frontend and routes them to the corresponding Lambda integrations.

The project uses two main operations:

| HTTP Method | Purpose |
|---|---|
| GET | Retrieve student records |
| POST | Add a new student record |

**Responsibilities:**

- Create API resources and methods.
- Integrate API methods with Lambda functions.
- Receive frontend HTTP requests.
- Return Lambda responses to the frontend.
- Handle API deployment and CORS configuration.

**Important concepts learned:**

- REST API.
- HTTP methods.
- Lambda integration.
- API deployment stages.
- Invoke URL.
- CORS.
- API testing.

### 3. AWS Lambda – Serverless Compute

AWS Lambda is a serverless compute service that executes code in response to events without requiring users to manage servers.

In this project, Lambda functions handle student data operations.

**GET Lambda Function**

The GET function retrieves student information from DynamoDB and returns the result to API Gateway.

Its workflow:

1. Receive the API Gateway request.
2. Connect to the configured DynamoDB table.
3. Retrieve student records.
4. Format the response.
5. Return the response to API Gateway.

**POST Lambda Function**

The POST function receives student details and stores them in DynamoDB.

Its workflow:

1. Receive the API Gateway request.
2. Extract student information from the request body.
3. Connect to the DynamoDB table.
4. Insert the student record.
5. Return a response indicating the result.

**Important concepts learned:**

- Lambda functions.
- Function execution.
- Lambda handler.
- Event and context objects.
- Lambda execution roles.
- Environment variables.
- CloudWatch execution logs.
- API Gateway integration.

### 4. Amazon DynamoDB – NoSQL Database

Amazon DynamoDB is a fully managed NoSQL database service.

It stores the student information used by the application.

The project uses a DynamoDB table named:

```text
studentData
```

The student records contain the following attributes:

| Attribute | Description | Example |
|---|---|---|
| studentid | Student identifier / partition key | 1 |
| name | Student name | Pranay |
| class | Student's class | Sixth |
| age | Student's age | 13 |

**Responsibilities:**

- Store student records.
- Support backend data insertion.
- Retrieve student information.
- Provide managed NoSQL data storage.

**Important concepts learned:**

- DynamoDB tables.
- Partition keys.
- Items and attributes.
- PutItem operation.
- Scan operation.
- NoSQL database concepts.
- AWS SDK integration.

### 5. AWS IAM – Identity and Access Management

AWS IAM manages access to AWS resources.

In this project, IAM is important because Lambda needs permission to communicate with DynamoDB.

The Lambda execution role provides the required permissions.

For example, depending on the function's implementation, permissions may include:

- `dynamodb:PutItem`
- `dynamodb:Scan`
- `dynamodb:GetItem`
- `logs:CreateLogGroup`
- `logs:CreateLogStream`
- `logs:PutLogEvents`

The permissions should be restricted to the required DynamoDB table and operations.

**Important concepts learned:**

- IAM users and roles.
- IAM policies.
- Lambda execution roles.
- Resource-based permissions.
- Least privilege principle.
- AWS service-to-service access.

---

## 🔄 Application Features

### 1. Student Management Interface

The application provides a frontend interface through which users can interact with the student management system.

### 2. Add Student Records

Users can enter student details through the frontend form.

The application sends the information to API Gateway, which invokes the POST Lambda function.

The Lambda function stores the record in DynamoDB.

### 3. Retrieve Student Records

Users can request student records through the application.

The GET Lambda function retrieves the records from DynamoDB and returns them to the frontend.

### 4. Serverless Backend

The application uses AWS Lambda instead of maintaining a continuously running backend server.

### 5. Cloud-Based Data Storage

Student information is stored in Amazon DynamoDB rather than a locally maintained database.

### 6. Frontend and Backend Integration

JavaScript communicates with API Gateway using HTTP requests.

### 7. IAM-Based Access Control

IAM roles control the permissions required by Lambda to access AWS resources.

---

## 📁 Project Structure

The repository contains `src/` and `tests/` directories. The following is a logical overview of the files and responsibilities to document; verify the exact filenames against your current repository before publishing.

```text
aws-serverless-student-management-system/
│
├── src/
│   ├── frontend/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   │
│   └── lambda/
│       ├── get_student.py
│       └── insert_student.py
│
├── tests/
│
└── README.md
```

### Important Component Responsibilities

**Frontend Files**

- `index.html` – Defines the student management interface.
- `style.css` – Controls the frontend design and styling.
- `script.js` – Sends API requests and displays student records.

**Backend Lambda Functions**

- GET function – Retrieves student records from DynamoDB.
- POST function – Inserts new student records into DynamoDB.

**Tests Directory**

Contains the test-related files associated with the project. Document the exact test framework and commands after verifying the contents.

---

## ⚙️ AWS Implementation and Setup

The following steps describe the deployment workflow using the AWS Management Console.

### Step 1: Create a DynamoDB Table

1. Sign in to the AWS Management Console.
2. Open Amazon DynamoDB.
3. Select Tables.
4. Click Create table.
5. Enter the table name:

```text
studentData
```

6. Configure the partition key:

```text
studentid
```

7. Select String as the partition key type.
8. Configure the capacity mode according to your requirements.
9. Create the table.

**Expected result:** The `studentData` table is created and ready to store student records.

### Step 2: Create the GET Lambda Function

1. Open AWS Lambda.
2. Select Create function.
3. Choose Author from scratch.
4. Enter a function name, for example:

```text
getStudent
```

5. Select the Python runtime used by your implementation.
6. Configure the execution role.
7. Create the function.
8. Add the Python code responsible for retrieving student records from DynamoDB.
9. Configure the required DynamoDB permissions.
10. Deploy the function.

**Expected result:** The GET Lambda function can retrieve student information from DynamoDB.

### Step 3: Create the POST Lambda Function

1. Open AWS Lambda.
2. Select Create function.
3. Choose Author from scratch.
4. Enter a function name, for example:

```text
insertStudentData
```

5. Select the appropriate Python runtime.
6. Configure the execution role.
7. Create the function.
8. Add the code responsible for inserting student records.
9. Configure the required DynamoDB permissions.
10. Deploy the function.

**Expected result:** The POST Lambda function can receive student information and insert it into DynamoDB.

### Step 4: Configure IAM Permissions

Lambda requires permission to interact with DynamoDB.

Navigate to:

```text
AWS Console → IAM → Roles
```

Find the execution role associated with the Lambda function.

Attach an appropriate policy that allows the required DynamoDB actions on the `studentData` table.

For example, a policy for a function that inserts records could include:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem"
      ],
      "Resource": "arn:aws:dynamodb:eu-west-1:ACCOUNT_ID:table/studentData"
    }
  ]
}
```

For the GET function, grant the appropriate read permissions, such as `dynamodb:Scan` if the function uses a Scan operation.

Replace `ACCOUNT_ID` with your AWS account ID and verify the region.

**Important:** Do not grant unnecessary permissions. Use separate least-privilege policies for the functions where practical.

### Step 5: Test Lambda Functions

Use the Lambda console's Test feature.

For the POST function, test with a sample event matching the function's expected API Gateway request format.

Example student data:

```json
{
  "body": "{\"studentid\":\"1\",\"name\":\"Pranay\",\"class\":\"Sixth\",\"age\":\"13\"}"
}
```

The exact event format must match how your Lambda function parses the request body.

For the GET function, create a test event matching its expected input.

Verify that the function returns the student records successfully.

### Step 6: Create an API Gateway

1. Open Amazon API Gateway.
2. Select Create API.
3. Choose the API type used by your implementation.
4. Create an API named:

```text
student
```

5. Create the required API resources and methods.
6. Configure the GET method with the GET Lambda function.
7. Configure the POST method with the POST Lambda function.
8. Enable the required Lambda integration permissions.
9. Configure CORS for the frontend origin.
10. Deploy the API to a stage.

**Expected result:** API Gateway provides an invoke URL that the frontend can use.

### Step 7: Test API Gateway

Test the GET and POST methods using the API Gateway console or an API testing tool.

Example POST request body:

```json
{
  "studentid": "2",
  "name": "Rahul",
  "class": "Seventh",
  "age": "14"
}
```

Verify that the response indicates successful processing.

Then test the GET endpoint and confirm that the inserted record is returned.

### Step 8: Configure the S3 Bucket

1. Open Amazon S3.
2. Create or select the frontend bucket.
3. Upload the HTML, CSS, and JavaScript files.
4. Enable static website hosting.
5. Configure the index document.
6. Configure the required bucket access settings for the website.
7. Configure the frontend API endpoint in the JavaScript file.
8. Open the S3 website endpoint and verify the application.

**Expected result:** The frontend application is accessible through the S3 website endpoint.

**Security note:** Public website hosting should be used carefully. For a more secure production architecture, consider private S3 access through CloudFront and Origin Access Control.

---

## 🔗 Frontend and Backend Integration

One of the most important parts of this project is connecting the frontend to API Gateway.

The frontend JavaScript sends HTTP requests to the API Gateway invoke URL.

Conceptually, the requests work as follows:

### POST Request

```javascript
fetch(API_ENDPOINT, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(studentData)
});
```

This sends student information to the backend.

### GET Request

```javascript
fetch(API_ENDPOINT, {
    method: "GET"
})
.then(response => response.json())
.then(data => {
    console.log(data);
});
```

This retrieves student information from the backend.

**Note:** These are illustrative examples. Use the actual endpoint paths, request formats, and frontend functions implemented in your repository.

---

## 🌐 Understanding CORS

CORS stands for Cross-Origin Resource Sharing.

It controls whether a browser allows a frontend from one origin to access resources from another origin.

In this project:

- The frontend is hosted on S3.
- The backend API is hosted on API Gateway.
- The frontend sends requests to a different domain.

Therefore, CORS must be configured correctly.

### Common CORS Headers

A Lambda response may include headers similar to:

```python
headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Access-Control-Allow-Methods": "OPTIONS,GET,POST"
}
```

The actual allowed origins, headers, and methods should match your API configuration.

### Common CORS Problems

- Missing `Access-Control-Allow-Origin`.
- Incorrect allowed HTTP methods.
- Missing allowed headers.
- OPTIONS preflight request not configured.
- API Gateway and Lambda CORS configurations conflicting.
- Incorrect API endpoint in frontend JavaScript.

**Interview point:** CORS is enforced by browsers. A successful Lambda test does not necessarily mean a browser-based frontend request will work.

---

## 🧪 Testing and Validation

After deployment, validate each AWS component.

### 1. DynamoDB Verification

Open the DynamoDB table:

```text
studentData
```

Navigate to Explore table items.

Verify that student records have been inserted successfully.

### 2. Lambda Verification

Open each Lambda function and inspect:

- Function execution result.
- Response payload.
- Error messages.
- CloudWatch logs.

### 3. API Gateway Verification

Test the GET and POST methods.

Confirm that:

- POST requests reach the correct Lambda function.
- Student information is inserted into DynamoDB.
- GET requests return student records.
- API responses have the expected structure.

### 4. Frontend Verification

Open the S3 website endpoint.

Verify that:

- The student management page loads.
- The form accepts student information.
- Student records can be submitted.
- The records are displayed correctly.
- Browser console does not show API or CORS errors.

### 5. End-to-End Validation

Perform the complete application workflow:

```text
Open Website
     |
     v
Enter Student Information
     |
     v
Submit Form
     |
     v
API Gateway POST
     |
     v
Lambda Function
     |
     v
DynamoDB Insert
     |
     v
Retrieve Student Records
     |
     v
API Gateway GET
     |
     v
Frontend Displays Records
```

---
![Deploy]("/screenshots/04-student-added-successfully.png")

---

## 🛠️ Common Issues and Troubleshooting

| Problem | Possible Cause | Solution |
|---|---|---|
| Lambda returns AccessDeniedException | Missing DynamoDB IAM permissions | Verify Lambda execution role and policy |
| API returns Internal Server Error | Lambda exception or incorrect integration | Check Lambda CloudWatch logs |
| Student data is not inserted | Incorrect request body or table configuration | Verify API payload and Lambda code |
| GET API returns empty data | Wrong table, region, or scan configuration | Verify table name, region, and records |
| Frontend displays undefined values | Frontend property names do not match API response | Check JSON response structure and JavaScript mapping |
| CORS error in browser | Missing or incorrect CORS headers | Configure API Gateway, Lambda response, and OPTIONS handling |
| S3 website does not load | Incorrect static website hosting configuration | Verify index document and website endpoint |
| API Gateway does not invoke Lambda | Missing Lambda invocation permission | Verify API Gateway integration and Lambda resource permission |
| Lambda function fails | Incorrect runtime, handler, or code | Review Lambda configuration and logs |
| API endpoint is not working | Incorrect invoke URL or deployment stage | Verify the API URL and redeploy changes |

---

⭐ If you find this project useful, consider giving the repository a star!
