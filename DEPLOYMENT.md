# 🚀 Chat App Deployment Guide

## Deployment Overview
- **Backend**: Deploy to [Render.com](https://render.com) (Node.js + Socket.io)
- **Frontend**: Deploy to [Vercel](https://vercel.com) (React + Vite)

---

## Step 1: Push to GitHub

### 1a. Initialize Git (if not already done)
```bash
cd c:\Users\HP\chat-app
git init
git add .
git commit -m "Initial commit - Chat app ready for deployment"
```

### 1b. Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Create a repository named `chat-app`
3. Copy the commands shown and run them in your project folder

```bash
git remote add origin https://github.com/YOUR_USERNAME/chat-app.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

### 2a. Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub

### 2b. Deploy Backend
1. Click **"New +"** → **"Web Service"**
2. Select your GitHub repository `chat-app`
3. Fill in the settings:
   - **Name**: `chat-app-backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Root Directory**: `backend`

### 2c. Add Environment Variables
In the "Environment" section, add:
```
PORT=5000
MONGODB_URI=mongodb+srv://mounika:vSMG21L851vp4OCr@cluster0.1qipkaz.mongodb.net/chatapp?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CLIENT_URL=https://chat-app-frontend.vercel.app
```
(Replace `chat-app-frontend` with your actual Vercel domain)

### 2d. Deploy
- Click **"Create Web Service"**
- Wait for deployment (5-10 minutes)
- Copy your backend URL (e.g., `https://chat-app-backend.onrender.com`)

---

## Step 3: Deploy Frontend to Vercel

### 3a. Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub

### 3b. Import Project
1. Click **"Add New"** → **"Project"**
2. Select `chat-app` repository
3. Fill in the settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3c. Add Environment Variables
In "Environment Variables" add:
```
VITE_API_URL=https://chat-app-backend.onrender.com
```
(Replace with your actual Render backend URL)

### 3d. Deploy
- Click **"Deploy"**
- Wait for deployment (2-5 minutes)
- You'll get a live URL (e.g., `https://chat-app-frontend.vercel.app`)

---

## Step 4: Update Backend CLIENT_URL

1. Go back to Render Dashboard
2. Click on `chat-app-backend` service
3. Go to **"Environment"**
4. Update `CLIENT_URL` with your Vercel URL:
```
CLIENT_URL=https://your-vercel-app.vercel.app
```
5. Click **"Save"** (service will redeploy automatically)

---

## 🎉 Your App is Live!

**Frontend URL**: `https://your-app.vercel.app`
**Backend API**: `https://your-backend.onrender.com`

### Testing the Deployment
1. Open your frontend URL in browser
2. Register a new account
3. Login
4. Test chat functionality

---

## Troubleshooting

### Common Issues:

**Frontend shows "Connection Failed"**
- Make sure `VITE_API_URL` in Vercel matches your Render backend URL
- Check browser console for errors

**Backend logs show CORS errors**
- Verify `CLIENT_URL` in Render environment matches Vercel URL exactly
- Redeploy after updating environment variables

**MongoDB connection fails**
- Confirm MongoDB URI is correct in `.env`
- Check if IP whitelist includes Render's IP (should be * or 0.0.0.0/0)

**Socket.io connection fails**
- Verify `VITE_API_URL` in frontend `.env` points to backend URL

---

## Monitoring & Logs

**Render Dashboard**: Monitor backend logs at [dashboard.render.com](https://dashboard.render.com)
**Vercel Dashboard**: Monitor frontend logs at [vercel.com/dashboard](https://vercel.com/dashboard)

---

## Commands Reference

```bash
# Local development
cd backend && npm run dev    # Terminal 1
cd frontend && npm run dev   # Terminal 2

# Build for production
cd backend && npm start
cd frontend && npm run build
```
