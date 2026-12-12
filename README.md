# Simple Node.js Argo CD App

Contoh aplikasi Node.js sederhana dengan `Dockerfile` dan manifest Kubernetes (`k8s/`) untuk dikelola oleh Argo CD.

## Build Image

```bash
docker build -t ghcr.io/heriawanfb/simple-node-argocd-app:latest .
