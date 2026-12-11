# Sports Scheduler with Jenkins Automation

A web-based Sports Scheduler application with an automated CI/CD pipeline using Jenkins, Docker, and AWS EC2.

## Project Overview

The Sports Scheduler application helps administrators organize sports events and allows players to register for available matches.

The project also demonstrates DevOps practices by integrating Jenkins for continuous integration and continuous deployment, Docker for application containerization, and AWS EC2 for hosting.

## Features

- Admin and player authentication.
- Admin can create and manage sports events.
- Venue management and player-limit configuration.
- Players can register for sports events.
- Event scheduling and conflict management.
- PostgreSQL database integration.
- Automated build and testing through Jenkins.
- Docker-based application deployment.

## Technology Stack

| Category | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Frontend | EJS, HTML, CSS, JavaScript |
| Database | PostgreSQL |
| ORM | Sequelize |
| CI/CD | Jenkins |
| Containerization | Docker |
| Cloud | AWS EC2 |
| Version Control | Git, GitHub |

## Architecture

```text
Developer
   |
   v
GitHub Repository
   |
   v
Jenkins Pipeline
   |
   +---- Checkout Source Code
   |
   +---- Install Dependencies
   |
   +---- Run Tests
   |
   +---- Build Docker Image
   |
   +---- Deploy Application
   |
   v
Docker Container
   |
   v
Sports Scheduler Application
   |
   v
PostgreSQL Database
   |
   v
AWS EC2
```

*The diagram represents the intended CI/CD workflow. Adjust the stages to match your actual Jenkinsfile.*

## CI/CD Pipeline

The Jenkins pipeline is designed to automate the application deployment process.

1. **Source Code Management:** Jenkins retrieves the application source code from GitHub.
2. **Dependency Installation:** Installs the required Node.js packages.
3. **Testing:** Executes automated tests using Jest.
4. **Docker Build:** Builds a Docker image of the application.
5. **Deployment:** Runs the application in a Docker container on AWS EC2.
6. **Verification:** Checks whether the deployed application is responding.

## Project Structure

```text
sports_scheduler/
│
├── config/
├── models/
├── migrations/
├── public/
├── scripts/
├── tests/
├── views/
│
├── app.js
├── index.js
├── package.json
├── package-lock.json
├── Dockerfile
├── Jenkinsfile
├── .env.example
└── README.md
```

*The structure above is illustrative. Keep only files and directories that actually exist in your repository.*

## Prerequisites

Install the following tools:

- Node.js (20 or later)
- npm
- PostgreSQL
- Git
- Docker
- Jenkins (for CI/CD automation)

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Gokul-Immandi/sports_scheduler_with-jenkins_automation.git
```

### 2. Navigate to the project

```bash
cd sports_scheduler_with-jenkins_automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

```bash
cp .env.example .env
```

Update `.env` with your PostgreSQL database credentials and other required application settings.

Never commit your actual `.env` file or database passwords.

### 5. Prepare the database

Create the PostgreSQL database and user required by the application.

Configure the database settings in `.env`.

### 6. Start the application

```bash
npm start
```

Open:

```text
http://localhost:30032
```

## Run Tests

Execute the automated test suite:

```bash
npm test
```

## Docker

Build the application image:

```bash
docker build -t sports-scheduler .
```

Check available images:

```bash
docker images
```

Run the container after configuring the database connection and required environment variables:

```bash
docker run -d --name sports-scheduler -p 30032:30032 --env-file .env sports-scheduler
```

For PostgreSQL running outside the container, configure the database host so it is reachable from inside the container.

## Jenkins Automation

Jenkins is used to automate the CI/CD process.

Typical pipeline stages:

- GitHub source code checkout.
- Node.js dependency installation.
- Automated application testing.
- Docker image creation.
- Deployment to AWS EC2.
- Application health verification.

The pipeline is defined in the `Jenkinsfile` at the root of the repository.

## AWS EC2 Deployment

The application can be hosted on an AWS EC2 Ubuntu instance.

Deployment involves:

1. Launching an Ubuntu EC2 instance.
2. Installing the required runtime and Docker.
3. Configuring PostgreSQL connectivity.
4. Setting up Jenkins.
5. Connecting Jenkins to the GitHub repository.
6. Executing the Jenkins pipeline.
7. Verifying the deployed application.

Configure your EC2 security group to allow only the required inbound traffic. Do not expose PostgreSQL port 5432 publicly.

## Learning Outcomes

Through this project, I practiced:

- Building and running a Node.js application.
- Managing source code with Git and GitHub.
- Writing Jenkins CI/CD pipelines.
- Containerizing applications using Docker.
- Deploying applications on AWS EC2.
- Integrating a PostgreSQL database.
- Automating software build, testing, and deployment.

## Author

**Satya Gokul Ram**

GitHub: https://github.com/Gokul-Immandi
