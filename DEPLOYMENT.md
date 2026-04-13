# Deployment Guide

This guide explains how to deploy the Admin Panel Template to production using Vercel (frontend) and Railway (backend).

## Prerequisites

- GitHub account (for connecting repositories)
- Vercel account (free tier available)
- Railway account (free tier available)

## Frontend Deployment (Vercel)

### Step 1: Push to GitHub

```bash
cd admin-panel-template
git init
git add .
git commit -m "Initial commit: Admin Panel Template"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/admin-panel-template.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Select the `apps/frontend` directory as the root
5. Set environment variable:
   - `VITE_API_BASE_URL`: `https://your-backend-url.railway.app/api`
6. Click "Deploy"

**Frontend URL**: `https://your-project.vercel.app`

## Backend Deployment (Railway)

### Step 1: Deploy to Railway

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Select your repository
5. Configure:
   - Root directory: `apps/api`
   - Build command: `npm run build`
   - Start command: `npm start`
6. Set environment variables:
   ```
   PORT=3000
   NODE_ENV=production
   JWT_SECRET=your_secure_jwt_secret_here
   JWT_EXPIRY=24h
   JWT_REFRESH_EXPIRY=7d
   CORS_ORIGIN=https://your-project.vercel.app
   ```
7. Click "Deploy"

**Backend URL**: `https://your-backend-url.railway.app`

## Environment Variables

### Frontend (.env.production)
```
VITE_API_BASE_URL=https://your-backend-url.railway.app/api
VITE_APP_NAME=Admin Panel Template
```

### Backend (.env.production)
```
PORT=3000
NODE_ENV=production
JWT_SECRET=your_secure_jwt_secret_here
JWT_EXPIRY=24h
JWT_REFRESH_EXPIRY=7d
CORS_ORIGIN=https://your-project.vercel.app
```

## Demo Credentials

After deployment, use these credentials to log in:
- **Email**: admin@example.com
- **Password**: admin123

## Troubleshooting

### CORS Errors
- Ensure `CORS_ORIGIN` in backend matches your frontend URL
- Check that both frontend and backend are deployed correctly

### API Connection Issues
- Verify `VITE_API_BASE_URL` in frontend matches your backend URL
- Check backend logs in Railway dashboard

### Build Failures
- Clear build cache and redeploy
- Check Node.js version compatibility (v18+)

## Production Checklist

- [ ] Change JWT_SECRET to a secure random string
- [ ] Update CORS_ORIGIN to production frontend URL
- [ ] Set NODE_ENV to production
- [ ] Enable HTTPS on both services
- [ ] Set up error logging and monitoring
- [ ] Configure database (replace mock database)
- [ ] Set up automated backups
- [ ] Enable rate limiting on API
- [ ] Configure CDN for static assets
- [ ] Set up SSL certificates

## Alternative Deployment Options

### Backend Alternatives
- **Render**: https://render.com (similar to Railway)
- **Heroku**: https://heroku.com (paid after free tier)
- **AWS**: https://aws.amazon.com (more complex setup)

### Frontend Alternatives
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com (static only)
- **AWS S3 + CloudFront**: https://aws.amazon.com

---

For more information, refer to:
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
