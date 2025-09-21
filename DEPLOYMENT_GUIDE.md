# 🚀 Deploy Stan It Care to Render - Complete Guide

## 📋 Prerequisites
- A GitHub account
- A Render account (free at render.com)
- Git installed on your computer

## 🔧 Step 1: Prepare Your Code (COMPLETED ✅)

The following files have been created/updated for deployment:
- ✅ `render.yaml` - Render deployment configuration
- ✅ `backend/.gitignore` - Updated to exclude sensitive files
- ✅ `backend/uploads/.gitkeep` - Keeps uploads directory structure
- ✅ Backend package.json scripts updated
- ✅ Server configured to use environment PORT

## 📤 Step 2: Push to GitHub

### Option A: Using Git Command Line
```bash
# Navigate to your project directory
cd "C:\Users\imran\OneDrive\Desktop\new google\GoogleGenAI"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit the changes
git commit -m "Initial commit - Stan It Care marketplace"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/GoogleGenAI.git

# Push to GitHub
git push -u origin main
```

### Option B: Using GitHub Desktop
1. Download and install GitHub Desktop
2. Open GitHub Desktop and sign in
3. Click "Add an Existing Repository from your Hard Drive"
4. Navigate to your project folder
5. Publish the repository to GitHub

## 🌐 Step 3: Deploy Backend on Render

1. **Go to Render Dashboard**
   - Visit https://render.com and sign in
   - Click "New +" button

2. **Create Web Service**
   - Select "Web Service"
   - Connect your GitHub account
   - Choose your `GoogleGenAI` repository

3. **Configure Backend Service**
   ```
   Name: stanit-care-backend
   Environment: Node
   Build Command: cd backend && npm install
   Start Command: cd backend && npm start
   Instance Type: Free
   ```

4. **Set Environment Variables**
   - Add environment variable: `NODE_ENV` = `production`
   - Add environment variable: `PORT` = `10000`

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note down the backend URL (e.g., https://stanit-care-backend.onrender.com)

## 🎨 Step 4: Deploy Frontend on Render

1. **Create Another Web Service**
   - Click "New +" → "Web Service"
   - Select the same repository

2. **Configure Frontend Service**
   ```
   Name: stanit-care-frontend
   Environment: Node
   Build Command: cd frontend && npm install && npm run build
   Start Command: cd frontend && npm start
   Instance Type: Free
   ```

3. **Set Environment Variables**
   ```
   NODE_ENV = production
   NEXT_PUBLIC_API_URL = [YOUR_BACKEND_URL_FROM_STEP_3]
   ```
   Replace `[YOUR_BACKEND_URL_FROM_STEP_3]` with your actual backend URL

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (10-15 minutes)

## ⚙️ Step 5: Configure Services

1. **Update Backend CORS** (if needed)
   - In your backend code, ensure CORS allows your frontend domain
   - Redeploy if changes are made

2. **Test API Connection**
   - Visit your frontend URL
   - Check browser console for any API errors
   - Verify that products and data are loading

## 🔍 Step 6: Verify Deployment

### ✅ Backend Verification
- Visit: `https://your-backend-url.onrender.com/api/health`
- Should return: `{"status": "OK", "message": "Stan It Care API is running"}`

### ✅ Frontend Verification
- Visit your frontend URL
- Check that the homepage loads correctly
- Verify product cards display properly
- Test navigation between pages

## 🚨 Common Issues & Solutions

### Issue 1: Build Fails
**Solution:** Check the build logs in Render dashboard
- Ensure all dependencies are in package.json
- Check for any TypeScript errors

### Issue 2: API Not Connecting
**Solution:** 
- Verify NEXT_PUBLIC_API_URL environment variable
- Check CORS settings in backend
- Ensure backend is deployed and running

### Issue 3: Images Not Loading
**Solution:**
- Upload placeholder images to a CDN
- Use absolute URLs for images
- Consider using Cloudinary for image hosting

### Issue 4: Free Tier Limitations
**Render Free Tier Limits:**
- Services sleep after 15 minutes of inactivity
- 750 hours/month (shared across all services)
- First request after sleep may be slow (cold start)

## 🎯 Final Steps

1. **Custom Domain** (Optional)
   - In Render dashboard → Settings → Custom Domains
   - Add your domain and configure DNS

2. **SSL Certificate**
   - Automatically provided by Render
   - HTTPS enabled by default

3. **Monitor Deployment**
   - Check Render dashboard for service health
   - Monitor logs for any errors

## 📱 Your Live URLs

After deployment, you'll have:
- **Frontend:** `https://stanit-care-frontend.onrender.com`
- **Backend API:** `https://stanit-care-backend.onrender.com`

## 🔄 Future Updates

To update your deployed app:
1. Make changes to your local code
2. Commit and push to GitHub
3. Render will automatically redeploy your services

---

**🎉 Congratulations! Your Stan It Care marketplace is now live!**

**Need help?** Check Render's documentation at https://render.com/docs