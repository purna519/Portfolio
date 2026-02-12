---
description: How to deploy the portfolio to Vercel
---

# Deployment Guide

Follow these steps to deploy your premium portfolio to Vercel for free.

## 1. Initialize Git and Push to GitHub
If you haven't already, push your code to a GitHub repository:
```bash
git init
git add .
git commit -m "Initial portfolio commit"
# Create a new repo on GitHub and then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## 2. Connect to Vercel
1. Go to [Vercel](https://vercel.com/) and sign up with GitHub.
2. Click **"Add New"** > **"Project"**.
3. Import your portfolio repository.
4. Vercel will automatically detect **Vite** as the framework.
5. Click **"Deploy"**.

## 3. Manual Build (Optional)
If you want to build the project locally first:
```bash
npm run build
```
The output will be in the `dist` folder. You can drag and drop this folder into Vercel's manual upload dashboard.

> [!TIP]
> Connecting via GitHub is recommended as it will auto-deploy every time you push new changes!
