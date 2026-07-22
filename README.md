
# Todo API CI/CD Demo

This is a complete CI/CD pipeline demo project for a simple Todo REST API.

## Project Structure

- `server.js`: Express.js Todo API with in-memory storage
- `server.test.js`: Jest + Supertest test suite
- `package.json`: Dependencies and scripts
- `Dockerfile`: Multi-stage Docker build
- `nginx.conf`: Nginx reverse proxy config
- `.github/workflows/deploy.yml`: GitHub Actions CI/CD pipeline

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Run tests:
   ```bash
   npm test
   ```

## How to Run with Docker

1. Build the image:
   ```bash
   docker build -t todo-cicd-demo .
   ```

2. Run the container:
   ```bash
   docker run -d -p 3000:3000 --name todo-api todo-cicd-demo
   ```

## GitHub Secrets Setup

Add the following secrets to your GitHub repository:

- `DOCKERHUB_USERNAME`: Your Docker Hub username
- `DOCKERHUB_TOKEN`: Your Docker Hub access token
- `SSH_HOST`: Your remote server hostname/IP
- `SSH_USER`: Your remote server username
- `SSH_KEY`: Your private SSH key for accessing the remote server

## CI/CD Pipeline Stages

1. **Test**: Runs on every push and pull request. Installs dependencies and runs the test suite.
2. **Build and Push**: Runs after tests pass. Builds the Docker image and pushes it to Docker Hub.
3. **Deploy**: Runs only on push to main. SSHes into the remote server, pulls the new image, and restarts the container.

