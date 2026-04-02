# 🚀 Deployment Checklist - Quick Reference

## Phase 1: GitHub Setup (5-10 minutes)

```bash
cd "d:\pcp full stack project"

# Initialize git
git init

# Configure user
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Add and commit
git add .
git commit -m "Initial commit: Support Ticket Management System"

# Add remote and push
git remote add origin https://github.com/mritula2311/support-ticket-management-system.git
git branch -M main
git push -u origin main
```

**Verify:** Check https://github.com/mritula2311/support-ticket-management-system

---

## Phase 2: Backend Deployment (10-15 minutes)

### Option A: Deploy to Render

1. Sign up at https://render.com
2. Click **"New Web Service"** → Connect GitHub repo
3. **Settings:**
   - Name: `support-ticket-system-api`
   - Region: Select your region
   - Branch: `main`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: `support-ticket-system/backend`

4. **Environment Variables:**
   ```
   DATABASE_URL=mongodb+srv://mritula:123@support-ticket-manageme.agxnpdo.mongodb.net/?appName=support-ticket-management-system
   JWT_SECRET=super_secret_jwt_key_here
   NODE_ENV=production
   PORT=5000
   ```

5. Deploy and get URL: `https://support-ticket-system-api.onrender.com`

### Option B: Deploy to Railway

1. Sign up at https://railway.app
2. Click **"New Project"** → **"Deploy from GitHub"**
3. Select repository and configure same settings as above
4. Get URL after deployment

### Option C: Deploy to Heroku

1. Install Heroku CLI
2. Run: `heroku create support-ticket-system-api`
3. Configure environment variables
4. Deploy: `git push heroku main`

**Save Backend URL for next step!**

---

## Phase 3: Frontend Deployment (10-15 minutes)

### Option A: Deploy to Vercel (Recommended)

1. Sign up at https://vercel.com with GitHub
2. Click **"Add New"** → **"Project"** → Select repo
3. **Settings:**
   - Framework: `Vite`
   - Root Directory: `support-ticket-system/frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Environment Variables:**
   ```
   VITE_API_BASE_URL=https://support-ticket-system-api.onrender.com/api
   ```
   (Replace with your actual backend URL)

5. Deploy and get URL: `https://support-ticket-management-system.vercel.app`

### Option B: Deploy to Netlify

1. Sign up at https://netlify.com with GitHub
2. Click **"Add new site"** → **"Import project"**
3. Configure same settings as above
4. Add environment variables
5. Deploy

**Save Frontend URL for README!**

---

## Phase 4: Update Documentation (5 minutes)

Edit `README.md` and update section:

```markdown
## 🔗 Live Deployment Links

### Frontend
**URL:** https://support-ticket-management-system.vercel.app  
**Platform:** Vercel  
**Status:** ✅ Live

### Backend  
**URL:** https://support-ticket-system-api.onrender.com  
**Platform:** Render  
**Status:** ✅ Live

### Database
**Provider:** MongoDB Atlas  
**Status:** ✅ Active
```

Push changes:
```bash
git add README.md
git commit -m "Update deployment links"
git push
```

---

## Phase 5: Testing (5-10 minutes)

### Test Backend
```bash
# Check if running
curl https://support-ticket-system-api.onrender.com/

# Should return: "Support Ticket System API is running..."
```

### Test Frontend
Visit: https://support-ticket-management-system.vercel.app

Should show login page.

### Test Full Flow
1. Register customer account
2. Register agent account
3. Login as customer
4. Create a ticket
5. Login as agent
6. View and manage tickets

---

## Quick Command Reference

```bash
# Push updates to GitHub (runs auto-deployment)
git add .
git commit -m "Your message"
git push origin main

# View logs
# Vercel: Dashboard → Deployments → Logs
# Render: Dashboard → Service → Logs

# Redeploy
# Vercel: Dashboard → Deployments → ... → Redeploy
# Render: Dashboard → Manual Deploy → Deploy latest commit
```

---

## Environment Variables Reference

### Backend (.env)
```env
PORT=5000
NODE_ENV=production
DATABASE_URL=mongodb+srv://mritula:123@support-ticket-manageme.agxnpdo.mongodb.net/?appName=support-ticket-management-system
JWT_SECRET=super_secret_jwt_key_here
CORS_ORIGIN=https://support-ticket-management-system.vercel.app
```

### Frontend (.env)
```env
VITE_API_BASE_URL=https://support-ticket-system-api.onrender.com/api
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Check logs in deployment dashboard |
| API not reachable | Verify backend URL in frontend .env |
| Database connection error | Check MongoDB Atlas connection string |
| CORS error | Verify CORS_ORIGIN in backend .env |
| Slow cold start | Free tier services take 30s to wake up |

---

## Estimated Total Time: 30-45 minutes

✅ GitHub push: 5-10 min  
✅ Backend deploy: 10-15 min  
✅ Frontend deploy: 10-15 min  
✅ Update docs: 5 min  
✅ Testing: 5-10 min  

---

## Success Criteria

- [ ] GitHub repository contains all code
- [ ] Backend API responds at live URL
- [ ] Frontend loads at live URL
- [ ] Can register and login on live app
- [ ] Can create and manage tickets on live app
- [ ] README includes all live links
- [ ] Documentation is complete and accurate

**Deployment Complete! 🎉**
