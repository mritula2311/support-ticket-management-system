# 🚀 Getting Started Guide

## Quick Start (3 Simple Steps)

### Step 1️⃣: Push to GitHub (5 min)

```bash
cd "d:\pcp full stack project"
git init
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git add .
git commit -m "Initial commit: Support Ticket Management System"
git remote add origin https://github.com/mritula2311/support-ticket-management-system.git
git branch -M main
git push -u origin main
```

✅ **Result:** Code uploaded to GitHub

---

### Step 2️⃣: Deploy Backend to Render (10 min)

1. Sign up at **https://render.com** (use GitHub login)
2. Click **"New Web Service"**
3. Select your GitHub repository
4. **Settings:**
   - Name: `support-ticket-system-api`
   - Build: `npm install`
   - Start: `npm start`
   - Root: `support-ticket-system/backend`

5. **Add Environment Variables:**
   - `DATABASE_URL=mongodb+srv://mritula:123@support-ticket-manageme.agxnpdo.mongodb.net/?appName=support-ticket-management-system`
   - `JWT_SECRET=super_secret_jwt_key_here`
   - `NODE_ENV=production`

6. Deploy and **save your backend URL** (e.g., `https://support-ticket-system-api.onrender.com`)

✅ **Result:** Backend running and accessible

---

### Step 3️⃣: Deploy Frontend to Vercel (10 min)

1. Sign up at **https://vercel.com** (use GitHub login)
2. Click **"Add New Project"**
3. Select your GitHub repository
4. **Settings:**
   - Framework: `Vite`
   - Root: `support-ticket-system/frontend`
   - Build: `npm run build`
   - Output: `dist`

5. **Add Environment Variables:**
   - `VITE_API_BASE_URL=https://support-ticket-system-api.onrender.com/api`
   (Use your backend URL from Step 2)

6. Deploy and **save your frontend URL** (e.g., `https://support-ticket-management-system.vercel.app`)

✅ **Result:** Frontend live and connected to backend!

---

## 📝 Update README (Optional but Recommended)

Edit `README.md` - Find "Live Deployment Links" section and add:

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
```

Then push:
```bash
git add README.md
git commit -m "Update: Add live deployment links"
git push origin main
```

---

## ✅ Verify Everything Works

### Test Backend
```bash
curl https://support-ticket-system-api.onrender.com/
```
Should return: `"Support Ticket System API is running..."`

### Test Frontend
Visit: `https://support-ticket-management-system.vercel.app`  
Should show login page

### Test Full Flow
1. Register customer account
2. Register agent account
3. Login as customer → Create ticket
4. Login as agent → View & manage tickets
5. Update ticket status
6. Test reassignment

---

## 📚 Documentation

- **README.md** - Full project documentation
- **API_DOCUMENTATION.md** - All API endpoints with examples
- **DEPLOYMENT_CHECKLIST.md** - Quick reference checklist

---

## 🎯 Done!

Your Support Ticket Management System is now **LIVE** and ready to use! 🎉

**Frontend:** Share this with users  
**Backend:** Share this with developers  
**Both:** Push updates to GitHub for auto-deployment

---

## 🆘 Need Help?

| Issue | Solution |
|-------|----------|
| Forgot backend URL? | Check Render dashboard |
| Forgot frontend URL? | Check Vercel dashboard |
| API not responding? | Check backend logs in Render |
| Frontend won't load? | Check build logs in Vercel |
| Database error? | Verify MongoDB connection string |

---

## 📞 Quick Links

- **GitHub Repo:** https://github.com/mritula2311/support-ticket-management-system
- **Render Dashboard:** https://dashboard.render.com
- **Vercel Dashboard:** https://vercel.com/dashboard
- **MongoDB Atlas:** https://cloud.mongodb.com
- **API Docs:** See API_DOCUMENTATION.md

---

**Total Setup Time: ~25-30 minutes** ⏱️

**Status: READY FOR PRODUCTION** ✅
