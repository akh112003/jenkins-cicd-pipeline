pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                    docker run --rm \
                    --user "$(id -u):$(id -g)" \
                    -e HOME=/tmp \
                    -e npm_config_cache=/tmp/.npm \
                    -v "$WORKSPACE:/app" \
                    -w /app \
                    node:26-alpine npm ci
                '''
            }
        }

        stage('Test') {
            steps {
                sh '''
                    docker run --rm \
                    --user "$(id -u):$(id -g)" \
                    -e HOME=/tmp \
                    -e npm_config_cache=/tmp/.npm \
                    -v "$WORKSPACE:/app" \
                    -w /app \
                    node:26-alpine npm test
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t jenkins-cicd-pipeline:v1 .'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker stop jenkins-demo || true'
                sh 'docker rm jenkins-demo || true'
                sh 'docker run -d -p 3000:3000 --name jenkins-demo jenkins-cicd-pipeline:v1'
            }
        }
    }
}
