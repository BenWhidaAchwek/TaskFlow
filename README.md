
# TaskFlow – Frontend

## 1. Présentation du projet

TaskFlow est une application web de gestion des tâches développée dans le cadre d'un mini-projet DevOps.

Cette partie concerne le développement et le déploiement du frontend de l'application. Elle propose une interface simple et intuitive permettant de naviguer entre les différentes fonctionnalités de gestion des tâches.

Le frontend est développé avec **React** et **Vite**.

## 2. Technologies utilisées

- React 19
- React Router
- Vite
- CSS
- Docker
- Nginx
- Kubernetes
- Minikube
- Docker Hub

## 3. Fonctionnalités

Le frontend comprend les pages et composants suivants :

- **Login** : page de connexion.
- **Register** : page d'inscription.
- **Dashboard** : tableau de bord principal.
- **All Tasks** : affichage de toutes les tâches.
- **Completed Tasks** : affichage des tâches terminées.
- **Add Task** : ajout d'une tâche.
- **Edit Task** : modification d'une tâche.
- **Sidebar et Navbar** : navigation dans l'application.

> Remarque : les formulaires Login et Register sont actuellement des interfaces frontend. Leur fonctionnement réel nécessite l'intégration avec le backend.

## 4. Structure du projet

```text
frontend/
├── src/
│   ├── components/
│   │   ├── AddTask.jsx
│   │   ├── EditTask.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── AllTasks.jsx
│   │   ├── Completed.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── Dockerfile
├── package.json
└── package-lock.json
```

## 5. Installation et exécution locale

### Prérequis

- Node.js
- npm

### Installer les dépendances

```bash
cd frontend
npm install
```

### Lancer l'application

```bash
npm run dev
```

L'application sera accessible sur :

http://localhost:5173

### Construire l'application

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

## 6. Conteneurisation avec Docker

Un Dockerfile multi-stage est utilisé pour construire l'application React avec Node.js, puis servir les fichiers générés avec Nginx.

### Construire l'image Docker

Depuis le dossier `frontend` :

```bash
docker build -t taskflow-frontend .
```

### Exécuter le conteneur

```bash
docker run -d -p 8081:80 --name taskflow-frontend-container taskflow-frontend
```

L'application sera accessible sur :

http://localhost:8081

### Publier l'image sur Docker Hub

```bash
docker tag taskflow-frontend ghanmimolka/taskflow-frontend:latest
docker push ghanmimolka/taskflow-frontend:latest
```

Une deuxième version de l'image a également été publiée avec le tag `v2`.

## 7. Déploiement avec Kubernetes et Minikube

Le frontend est déployé dans un cluster Kubernetes local exécuté avec Minikube.

Les fichiers de configuration se trouvent dans le dossier `kubernetes/` :

- `frontend-deployment.yaml` : définit le Deployment et les réplicas.
- `frontend-service.yaml` : expose le frontend avec un Service de type NodePort.

### Démarrer Minikube

```bash
minikube start --driver=docker
```

### Déployer le frontend

Depuis la racine du projet :

```bash
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
```

### Vérifier le déploiement

```bash
kubectl get pods
kubectl get deployments
kubectl get services
```

### Accéder à l'application

```bash
minikube service frontend-service
```

## 8. Tests Kubernetes réalisés

### Auto-healing

Suppression volontaire d'un Pod :

```bash
kubectl delete pod -l app=frontend
```

Kubernetes a automatiquement créé un nouveau Pod afin de maintenir le nombre de réplicas souhaité.

### Scalabilité

Augmentation du nombre de réplicas à trois :

```bash
kubectl scale deployment frontend-deployment --replicas=3
```

Vérification :

```bash
kubectl get pods
kubectl get deployments
```

Trois Pods ont été créés et sont passés à l'état Running.

### Rolling Update

Création et publication d'une nouvelle version de l'image Docker :

```bash
docker build -t ghanmimolka/taskflow-frontend:v2 .
docker push ghanmimolka/taskflow-frontend:v2
```

Mise à jour du Deployment Kubernetes :

```bash
kubectl set image deployment/frontend-deployment frontend=ghanmimolka/taskflow-frontend:v2
```

Vérification :

```bash
kubectl rollout status deployment/frontend-deployment
kubectl get pods
kubectl get deployment frontend-deployment -o wide
```

La mise à jour s'est terminée avec succès.

## 9. Docker Hub

Image Docker du frontend :

https://hub.docker.com/r/ghanmimolka/taskflow-frontend

## 10. GitHub

Dépôt du projet :

https://github.com/BenWhidaAchwek/TaskFlow

Branche frontend :

`frontend-branch`

## 11. Conclusion

La partie frontend de TaskFlow a été développée avec React et conteneurisée avec Docker.

Son déploiement a été réalisé avec Kubernetes sur Minikube. Les tests d'auto-healing, de scalabilité et de rolling update ont permis de vérifier le fonctionnement de l'orchestration et la disponibilité de l'application.
