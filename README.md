# Jenkins CI/CD Pipeline with Docker

## Project Overview

This project demonstrates the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using **Jenkins, Docker, Git, and GitHub**.

A simple Node.js web application is used to demonstrate how application code can be automatically checked out from GitHub, tested, containerized, and deployed using a Jenkins Declarative Pipeline.

The pipeline is configured to monitor the GitHub repository using Jenkins Poll SCM. Whenever new code changes are detected, Jenkins automatically triggers the pipeline.

The primary objective is to automate the application build, testing, and deployment process while reducing manual intervention.

---

## Objectives

- Understand and implement Jenkins CI/CD automation.
- Create a Declarative Jenkins Pipeline using a Jenkinsfile.
- Integrate Jenkins with a GitHub repository.
- Automate dependency installation and application testing.
- Build Docker images automatically.
- Deploy the application using Docker containers.
- Configure automatic pipeline triggering using Poll SCM.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Jenkins | CI/CD pipeline automation |
| Git | Version control |
| GitHub | Source code repository |
| Docker | Application containerization |
| Node.js | Application runtime |
| Express.js | Web application framework |
| Supertest | HTTP endpoint testing |
| Node.js Test Runner | Automated testing |
| Ubuntu Linux | Development and deployment environment |

---

## Project Architecture

```text
             Developer
                 |
                 |
          Push Code Changes
                 |
                 v
              GitHub
                 |
                 |
          Jenkins Poll SCM
                 |
                 v
          Jenkins Pipeline
                 |
                 v
          1. Checkout Code
                 |
                 v
       2. Install Dependencies
          (Node.js Container)
                 |
                 v
          3. Run Automated Tests
                 |
                 v
          4. Build Docker Image
                 |
                 v
          5. Deploy Application
                 |
                 v
          Docker Container
             (Port 3000)
                 |
                 v
          Running Web Application
```

### Pipeline Workflow

1. Developers push application changes to GitHub.
2. Jenkins periodically checks the repository for new commits.
3. Jenkins retrieves the source code and Jenkinsfile.
4. Dependencies are installed using a temporary Node.js Docker container.
5. Automated tests verify the application.
6. Docker builds a new application image.
7. Jenkins replaces the previous application container with the newly built container.

If automated tests fail, the pipeline stops before Docker image building and deployment.

---

## Project Structure

```text
jenkins-cicd-pipeline/
│
├── src/
│   └── app.js
│
├── tests/
│   └── app.test.js
│
├── screenshots/
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── Jenkinsfile
├── package.json
├── package-lock.json
└── README.md
```

### Important Files

| File | Description |
|---|---|
| `src/app.js` | Node.js Express application |
| `tests/app.test.js` | Automated application tests |
| `Dockerfile` | Instructions for building the Docker image |
| `Jenkinsfile` | Defines the automated CI/CD pipeline |
| `package.json` | Project dependencies and scripts |
| `package-lock.json` | Locks dependency versions |
| `.dockerignore` | Excludes unnecessary files from Docker builds |
| `.gitignore` | Excludes unnecessary files from Git tracking |

---

## Application Details

The application is built using Node.js and Express.js.

It provides two HTTP endpoints.

### 1. Homepage

**Endpoint:**

```text
GET /
```

**Response:**

```text
Welcome to Jenkins CI/CD Pipeline Project! - Auto Build Test
```

### 2. Health Check

**Endpoint:**

```text
GET /health
```

**Response:**

```json
{
  "status": "UP",
  "message": "Application is running successfully"
}
```

The health-check endpoint can be used to verify that the application is running correctly.

---

## Automated Testing

The project uses Node.js's built-in test runner and Supertest to perform automated HTTP endpoint testing.

Two test cases are implemented:

| Test Case | Expected Result |
|---|---|
| Homepage should return welcome message | HTTP 200 and expected welcome message |
| Health endpoint should return UP status | HTTP 200 and status UP |

### Run Tests Locally

Install dependencies:

```bash
npm ci
```

Execute the tests:

```bash
npm test
```

Expected result:

```text
tests 2
pass 2
fail 0
```

The Jenkins pipeline runs these tests automatically before proceeding to the Docker build stage.

---

## Docker Configuration

The application is containerized using Docker.

### Build Docker Image

```bash
docker build -t jenkins-cicd-pipeline:v1 .
```

### Run Docker Container

```bash
docker run -d -p 3000:3000 --name jenkins-demo jenkins-cicd-pipeline:v1
```

### Verify Running Container

```bash
docker ps
```

### Test Application

```bash
curl http://localhost:3000/
```

Health check:

```bash
curl http://localhost:3000/health
```

### Stop and Remove Container

```bash
docker stop jenkins-demo
docker rm jenkins-demo
```

---

## Jenkins Pipeline Configuration

The pipeline is implemented using a Declarative Jenkinsfile.

It contains five stages.

### Stage 1: Checkout

Retrieves the application source code from the configured GitHub repository.

### Stage 2: Install Dependencies

Uses a temporary Node.js 26 Alpine Docker container to install application dependencies.

```bash
npm ci
```

### Stage 3: Test

Executes automated tests using:

```bash
npm test
```

The pipeline proceeds only if the tests pass.

### Stage 4: Build Docker Image

Creates the application Docker image:

```bash
docker build -t jenkins-cicd-pipeline:v1 .
```

### Stage 5: Deploy

Stops and removes the previous application container, then starts a new container using the latest image.

```bash
docker stop jenkins-demo || true
docker rm jenkins-demo || true

docker run -d -p 3000:3000 \
  --name jenkins-demo \
  jenkins-cicd-pipeline:v1
```

---

## Automatic Pipeline Triggering

Jenkins Poll SCM is configured to monitor the GitHub repository.

**Polling schedule:**

```text
H/2 * * * *
```

This instructs Jenkins to check the repository approximately every two minutes.

When Jenkins detects a new commit, it automatically triggers the pipeline.

No manual Build Now action is required for subsequent code changes.

---

## Setup and Execution

### Prerequisites

Make sure the following tools are installed:

- Ubuntu Linux
- Java Development Kit
- Jenkins
- Git
- Docker
- Node.js and npm (for local development)

### Step 1: Clone Repository

```bash
git clone https://github.com/akh112003/jenkins-cicd-pipeline.git

cd jenkins-cicd-pipeline
```

### Step 2: Install Dependencies

```bash
npm ci
```

### Step 3: Run Tests

```bash
npm test
```

### Step 4: Build Docker Image

```bash
docker build -t jenkins-cicd-pipeline:v1 .
```

### Step 5: Run Application

```bash
docker run -d -p 3000:3000 \
  --name jenkins-demo \
  jenkins-cicd-pipeline:v1
```

### Step 6: Access Application

Open:

```text
http://localhost:3000
```

Health check:

```text
http://localhost:3000/health
```

### Step 7: Configure Jenkins

1. Open the Jenkins dashboard.
2. Create a new Pipeline job.
3. Select Pipeline script from SCM.
4. Choose Git as the SCM.
5. Enter the repository URL:

   `https://github.com/akh112003/jenkins-cicd-pipeline.git`

6. Set the branch specifier to `*/main`.
7. Set the Script Path to `Jenkinsfile`.
8. Enable Poll SCM.
9. Configure the polling schedule as `H/2 * * * *`.
10. Save the configuration.

Jenkins will now monitor the repository and execute the pipeline when it detects new changes.

---

## Project Testing and Results

The CI/CD pipeline was successfully executed using Jenkins.

The implementation was verified through multiple builds.

| Build | Result | Description |
|---|---|---|
| Build #1 | Failed | Initial npm permission issue |
| Build #2 | Successful | Corrected npm permissions and completed deployment |
| Build #3 | Failed | Automated test detected an outdated expected response |
| Build #4 | Successful | Updated test and completed the full pipeline automatically |

### Final Result

The successful pipeline execution verified:

- GitHub source code integration.
- Automated dependency installation.
- Successful execution of both application tests.
- Docker image creation.
- Deployment of the application container.
- Automatic pipeline triggering through Poll SCM.

**Final Jenkins build status: SUCCESS**

---

## Learning Outcomes

Through this project, I gained practical experience in:

- Understanding Continuous Integration and Continuous Deployment.
- Creating and configuring Jenkins Declarative Pipelines.
- Integrating Jenkins with GitHub.
- Managing application source code using Git.
- Writing and executing automated application tests.
- Building and running Docker containers.
- Automating application deployment.
- Configuring SCM polling for automatic pipeline execution.
- Identifying and troubleshooting pipeline failures.

---

## Future Improvements

The project can be extended with:

- GitHub Webhook integration.
- Docker Hub image publishing.
- Separate development and production environments.
- Docker Compose deployment.
- Kubernetes-based application deployment.
- Pipeline notifications.
- Monitoring and logging integration.

---

## GitHub Repository

**Project Repository:**

https://github.com/akh112003/jenkins-cicd-pipeline

---

## Author

**Akhil KK**

GitHub: https://github.com/akh112003

Project: Jenkins CI/CD Pipeline with Docker
