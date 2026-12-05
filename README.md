# TaskFlow – DevOps Project

## 1. Project Overview

**TaskFlow** is a task management application developed as part of a DevOps practical project.

The application allows users to register, log in, and manage their personal tasks through a REST API.

The project focuses on containerization with Docker and application deployment using Kubernetes.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API |
| PostgreSQL 15 | Database |
| Docker | Application containerization |
| Kubernetes | Application orchestration |
| Minikube | Local Kubernetes cluster |
| Git & GitHub | Version control |
| Postman | API testing |

## 3. Project Features

- User registration
- User authentication using JWT
- Create tasks
- Display tasks
- Display a task by ID
- Update tasks
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Update task status

### Task Status

- `TODO`
- `IN_PROGRESS`
- `DONE`

### Task Priority

- `LOW`
- `MEDIUM`
- `HIGH`

## 4. Project Structure

```text
Lab5-taskFlow/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── routes/
│   ├── .dockerignore
│   ├── .gitignore
│   ├── Dockerfile
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── schema.sql
│
├── k8s/
│   ├── namespace.yaml
│   ├── backend-configmap.yaml
│   ├── backend-deployment.yaml
│   ├── backend-service.yaml
│   ├── postgres-deployment.yaml
│   ├── postgres-pvc.yaml
│   ├── postgres-secret.yaml
│   └── postgres-service.yaml
│
└── README.md
```

## 5. Backend Configuration

The backend uses environment variables to connect to PostgreSQL.

| Variable | Description |
|---|---|
| `PORT` | Backend port |
| `DB_HOST` | Database host |
| `DB_PORT` | Database port |
| `DB_NAME` | Database name |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `JWT_SECRET` | JWT signing secret |

Sensitive values must be configured locally and must never be committed to GitHub.

## 6. Docker Setup

### Build the backend image

From the project root:

```bash
docker build -t taskflow-backend:v1 ./backend
```

### Verify the image

```bash
docker images
```

## 7. Kubernetes Deployment

The application is deployed using Minikube.

### Step 1: Start Minikube

```bash
minikube start --driver=docker
```

### Step 2: Create the namespace

```bash
kubectl apply -f k8s/namespace.yaml
```

### Step 3: Configure application settings

```bash
kubectl apply -f k8s/backend-configmap.yaml
```

Configure the Kubernetes Secret locally with the required database credentials and JWT secret. Do not apply the placeholder Secret template as real credentials.

### Step 4: Deploy PostgreSQL

```bash
kubectl apply -f k8s/postgres-pvc.yaml
kubectl apply -f k8s/postgres-deployment.yaml
kubectl apply -f k8s/postgres-service.yaml
```

### Step 5: Deploy the backend

```bash
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
```

### Step 6: Verify the deployment

```bash
kubectl get all -n taskflow
```

### Step 7: Access the backend

```bash
minikube service backend-service -n taskflow --url
```

Keep the terminal open while using the generated URL.

## 8. Kubernetes Architecture

The project uses the following components:

- **Namespace:** Isolates TaskFlow resources.
- **Backend Deployment:** Runs two backend replicas.
- **Backend Service:** Exposes the backend through NodePort.
- **PostgreSQL Deployment:** Runs the database.
- **PostgreSQL Service:** Provides internal database communication.
- **ConfigMap:** Stores non-sensitive configuration.
- **Secret:** Stores sensitive configuration.
- **PersistentVolumeClaim:** Provides persistent database storage.

## 9. API Endpoints

All task endpoints require JWT authentication.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks/add` | Create a task |
| GET | `/api/tasks/all` | Get all user tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PUT | `/api/tasks/update/:id` | Update a task |
| PATCH | `/api/tasks/update-status/:id` | Update task status |
| DELETE | `/api/tasks/delete/:id` | Delete a task |
| GET | `/api/tasks/filter/status?status=TODO` | Filter by status |
| GET | `/api/tasks/filter/priority?priority=HIGH` | Filter by priority |

### Authentication Header

For protected endpoints, use:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 10. Testing

The API was tested using Postman.

Tests include:

- User registration
- User login and JWT generation
- Task creation
- Task retrieval
- Task update
- Task status update
- Task deletion
- Task filtering
- PostgreSQL connectivity
- Data persistence after PostgreSQL Pod restart

## 11. Data Persistence

PostgreSQL uses a PersistentVolumeClaim named `postgres-pvc`.

The database data is stored in persistent storage, allowing it to remain available when the PostgreSQL Pod is recreated.

## 12. Project Repository

GitHub: https://github.com/BenWhidaAchwek/TaskFlow

## 13. Conclusion

TaskFlow demonstrates the use of DevOps practices to containerize and deploy a backend application.

Docker is used to package the backend application, while Kubernetes manages deployments, services, configuration, replicas, and persistent database storage.

The application was successfully deployed and tested in a local Minikube cluster.