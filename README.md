# Todo Premium App
Features: Signup + OTP email verification, JWT login, Google OAuth login, 3 free todos limit, Razorpay test premium upgrade, MongoDB Atlas, Redis cache/indexing, Docker, Kubernetes frontend/backend pods.

## Local run
1. Copy backend/.env.example to backend/.env and fill values.
2. Copy frontend/.env.example to frontend/.env and fill values.
3. Run Redis locally or use docker compose.

```bash
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev
```

## Docker
```bash
docker compose up --build
```

## Kubernetes
```bash
kubectl apply -f k8s/secret.example.yaml
kubectl apply -f k8s/redis.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml
```

Update image names before applying backend/frontend YAML.
