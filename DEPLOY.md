# Deployment Guide - GitHub & Netlify

## 📋 Quick Setup Checklist

- [ ] Create GitHub repository
- [ ] Initialize Git locally
- [ ] Push code to GitHub
- [ ] Connect Netlify to GitHub
- [ ] Deploy!

---

## 🔧 Step 1: Initialize Git Locally

```bash
cd Landing_page
git init
git add .
git commit -m "Initial commit: Professional GSAP landing page"
```

---

## 🐙 Step 2: Create GitHub Repository

### Option A: Using GitHub Web Interface

1. Go to https://github.com/new
2. **Repository name:** `landing-page` (or your preferred name)
3. **Description:** "Professional React landing page with GSAP + ScrollTrigger animations"
4. Choose **Public** (for easy Netlify integration)
5. DO NOT initialize README, .gitignore, or license (you already have them)
6. Click **Create repository**

### Option B: Using GitHub CLI

```bash
# Install GitHub CLI if not installed
# https://cli.github.com

gh repo create landing-page --public --source=. --remote=origin --push
```

---

## 📤 Step 3: Push Code to GitHub

```bash
# Add your GitHub repository URL
git remote add origin https://github.com/YOUR-USERNAME/landing-page.git

# Rename branch to main if needed
git branch -M main

# Push code
git push -u origin main
```

---

## 🚀 Step 4: Deploy to Netlify

### Option A: Netlify Web Interface (Recommended)

1. Go to https://netlify.com
2. Click **"New site from Git"**
3. Choose **GitHub** as your Git provider
4. Authorize Netlify to access your GitHub account
5. Select your `landing-page` repository
6. **Build settings should auto-fill:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - (If not, the `netlify.toml` file will handle it)
7. Click **"Deploy site"**
8. Wait 2-5 minutes for deployment
9. Your site will be live at: `https://your-site-name.netlify.app`

### Option B: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

---

## 📝 Step 5: Custom Domain (Optional)

1. In Netlify dashboard, go to **Site settings → Domain management**
2. Click **Add custom domain**
3. Enter your domain name
4. Update DNS records at your domain provider:
   - Point to Netlify's nameservers
   - Or create CNAME record: `your-domain.com → your-site-name.netlify.app`
5. Netlify auto-generates free SSL certificate

---

## 🔄 Continuous Deployment

Once connected, GitHub + Netlify auto-deploys on every push to `main`:

```bash
# Make changes locally
git add .
git commit -m "Update animations"
git push

# Netlify automatically rebuilds and deploys! 🚀
```

---

## ✅ Verify Deployment

- [ ] Visit your Netlify URL and test animations
- [ ] Scroll through all sections
- [ ] Test on mobile (use browser DevTools)
- [ ] Check browser console for errors
- [ ] Verify animations trigger correctly on scroll

---

## 🆘 Troubleshooting

### Build Fails on Netlify

**Check:**
1. Netlify build logs (Dashboard → Deploys → Failed deploy)
2. Run `npm run build` locally - does it work?
3. Missing `node_modules/`? → Netlify auto-installs dependencies
4. Wrong Node version? → Add to `netlify.toml`:
   ```toml
   [build.environment]
     NODE_VERSION = "20"
   ```

### Animations Don't Work on Live Site

1. Check browser console (F12) for errors
2. Verify GSAP is loaded: `window.gsap` in console
3. Run `ScrollTrigger.refresh()` in console
4. Clear browser cache (Ctrl+Shift+Del)
5. Try different browser

### Site Shows 404 on Refresh

**Fix:** This is configured in `netlify.toml` to redirect all routes to index.html:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

If still broken, delete and redeploy.

---

## 📊 Netlify Build Settings Reference

Your `netlify.toml` automatically configures:

| Setting | Value |
|---------|-------|
| Build Command | `npm run build` |
| Publish Directory | `dist` |
| Node Version | `20` |
| SPA Redirects | Enabled (routes → index.html) |
| Cache Control | 1 hour (HTML), 1 year (assets) |

---

## 🎯 Next Steps

- [ ] Share your live URL with others
- [ ] Monitor performance in Netlify Analytics
- [ ] Set up branch deploy previews (Settings → Deploy contexts)
- [ ] Enable auto-publish on pull requests
- [ ] Customize domain name

---

## 📞 Support Links

- **GitHub Issues:** https://github.com/YOUR-USERNAME/landing-page/issues
- **Netlify Support:** https://netlify.com/support
- **GSAP Docs:** https://greensock.com/gsap/
- **React Docs:** https://react.dev

