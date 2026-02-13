# ClearCut Deployment Guide

## 🚀 Deploying to Vercel (Front & Back)

Since this is a monorepo setup, you can deploy both frontend and backend to Vercel easily.

### Prerequisites

1.  **Push to GitHub**: Make sure your code is pushed to a GitHub repository.
2.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com).

### Deployment Steps

1.  **Import Project**:
    *   Go to Vercel Dashboard → "Add New..." → "Project".
    *   Select your GitHub repository (`clearcut`).

2.  **Configure Project**:
    *   **Framework Preset**: Vite
    *   **Root Directory**: `frontend` (Important!)
    
3.  **Environment Variables**:
    *   Add `REMOVE_BG_API_KEY` with your API key value.
    *   Add `VITE_API_URL` pointing to your deployed backend URL (or `/` if deploying together).

4.  **Deploy**: Click "Deploy".

---

## ALTERNATIVELY: Split Deployment (Recommended for Express)

For better performance with Express backends, it's often better to deploy Frontend and Backend separately.

### 1. Backend (Render / Railway)

**Render** is great for Node.js backends.

1.  Create a new **Web Service** on Render connected to your repo.
2.  **Root Directory**: `backend`
3.  **Build Command**: `npm install`
4.  **Start Command**: `node server.js`
5.  **Environment Variables**: Add `REMOVE_BG_API_KEY`.

### 2. Frontend (Vercel / Netlify)

1.  Deploy the `frontend` folder to Vercel.
2.  Set `VITE_API_URL` environment variable to your Render backend URL (e.g., `https://clearcut-api.onrender.com`).
3.  Update `frontend/src/App.jsx` to use this variable:
    ```javascript
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    ```

## 📦 Push to GitHub

Initialize git and push your changes:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
