# Steps to Push to GitHub and Deploy

## Step 1: Create a GitHub Repository

1. Go to [https://github.com/new](https://github.com/new)
2. Create a new repository with name: `student-portfolio` (or your preferred name)
3. **DO NOT** initialize with README, .gitignore, or license (we already have them)
4. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

After creating the repository on GitHub, you'll see instructions. Run these commands:

```powershell
# Set the remote origin (replace USERNAME with your GitHub username)
git remote add origin https://github.com/Dexterrrrrrrrr/student-portfolio.git

# Rename the default branch to main (optional but recommended)
git branch -M main

# Push all commits to GitHub
git push -u origin main
```

## Step 3: Deploy to Vercel (Recommended for Next.js)

### Option A: Deploy via Vercel Website (Easiest)

1. Go to [https://vercel.com](https://vercel.com)
2. Sign up/Login with your GitHub account
3. Click "Import Project"
4. Select your `student-portfolio` repository
5. Click "Import"
6. Vercel will automatically detect it's a Next.js project
7. Click "Deploy"
8. Your portfolio will be live in ~5 minutes!

**You'll get a URL like**: https://student-portfolio-xyz.vercel.app

### Option B: Deploy via Vercel CLI

```powershell
# Install Vercel CLI globally
npm install -g vercel

# In your project directory
cd "c:\Users\Admin\Desktop\student portfolio"

# Deploy
vercel
```

## Step 4: Set Custom Domain (Optional)

If you want a custom domain:

1. In Vercel Dashboard, go to Settings → Domains
2. Add your custom domain
3. Follow the DNS configuration instructions

## Step 5: Enable Automatic Deployments

Once deployed:
- Any push to your `main` branch on GitHub will automatically deploy to Vercel
- You'll see deployment status in your GitHub repository

## Troubleshooting

### Git not found after installation
Restart PowerShell or your terminal after installing Git.

### Push rejected
Make sure your GitHub credentials are configured:
```powershell
git config --global user.name "Dexter Rebong"
git config --global user.email "dimanrebong41@gmail.com"
```

### Build fails on Vercel
Check that all environment variables are set in Vercel dashboard if needed.

## What's on GitHub Now?

Your GitHub repository includes:
- ✅ All source code
- ✅ README with documentation
- ✅ Configuration files
- ✅ Components and styles
- ✅ Package dependencies (node_modules is ignored)

## Access Your Live Portfolio

**Local Development**: http://localhost:3000
**GitHub Repository**: https://github.com/Dexterrrrrrrrr/student-portfolio
**Live Deployment**: https://student-portfolio-xyz.vercel.app (or your custom domain)

## Making Updates

After making changes to your portfolio:

```powershell
# Add changes
git add .

# Commit with a message
git commit -m "Update: describe your changes"

# Push to GitHub
git push

# Vercel will automatically redeploy!
```

---

Your portfolio is now ready for the world to see! 🚀
