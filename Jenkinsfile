pipeline {
    agent any
    environment {
        IMAGE_NAME = 'sports-scheduler'
        CONTAINER_NAME = 'sports-scheduler'
        APP_PORT = '30032'
    }
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Install dependencies') {
            steps { sh 'npm install' }
        }
        stage('Automated tests') {
            steps { sh 'npm test' }
        }
        stage('Build Docker image') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest .'
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f ${CONTAINER_NAME} || true
                    docker run -d --restart unless-stopped \\
                      --name ${CONTAINER_NAME} \\
                      --network host \\
                      --env-file /opt/sports-scheduler/.env \\
                      ${IMAGE_NAME}:${BUILD_NUMBER}
                '''
            }
        }
        stage('Verify') {
            steps {
                sh '''
                    for attempt in $(seq 1 15); do
                      if curl --fail http://127.0.0.1:${APP_PORT}/health; then exit 0; fi
                      sleep 2
                    done
                    docker logs --tail 100 ${CONTAINER_NAME}
                    exit 1
                '''
            }
        }
    }
    post {
        success { echo 'Sports Scheduler CI/CD completed successfully.' }
        failure { echo 'Pipeline failed. Review the stage logs.' }
        always { echo 'Pipeline execution finished.' }
    }
}
