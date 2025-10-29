# Quick Start Deployment Guide ⚡

Get your Weather Alerts App live in 15 minutes!

## Prerequisites ✅
- GitHub account
- Vercel account  
- Supabase account

---

## Step 1: Supabase Setup (5 minutes)

1. Go to [supabase.com](https://supabase.com) → New Project
2. Create project (name it anything you want)
3. Go to SQL Editor → New Query
4. Copy and paste the contents of `supabase-setup.sql` file
5. Click "Run" 
6. Go to Settings → API
7. **SAVE THESE VALUES:**
   - Project URL: `https://xxxxx.supabase.co`
   - anon key: `eyJhbGc...` (long string)

---

## Step 2: GitHub Setup (3 minutes)

### Option A: Command Line
```bash
cd weather-alerts-app
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

### Option B: GitHub Desktop
1. Open GitHub Desktop
2. File → Add Local Repository → Select `weather-alerts-app` folder
3. Publish repository

---

## Step 3: Vercel Deployment (5 minutes)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repository
3. **Before deploying**, add Environment Variables:
   
   ```
   NEXT_PUBLIC_SUPABASE_URL = [Your Supabase URL from Step 1]
   NEXT_PUBLIC_SUPABASE_ANON_KEY = [Your Supabase anon key from Step 1]
   ```

4. Click "Deploy"
5. Wait 2-3 minutes ☕
6. Click "Visit" to see your live app!

---

## Your App is Live! 🎉

**URL:** `https://your-project.vercel.app`

Test it out:
1. Enter a ZIP code (try `90210` or `10001`)
2. Click "Search Alerts"
3. View any active weather alerts!

---

## Troubleshooting

**App deployed but shows errors?**
- Double-check environment variables in Vercel Settings → Environment Variables
- Make sure you ran the SQL script in Supabase
- Check Vercel deployment logs for details

**No alerts showing?**
- Try different ZIP codes
- The area may genuinely have no active alerts!
- Check browser console (F12) for error messages

**Need help?**
- See full README.md for detailed instructions
- Check Vercel deployment logs
- Verify Supabase table exists in Table Editor

---

## Next Steps

- Add your own custom domain in Vercel Settings
- Monitor search analytics in Supabase Table Editor
- Customize the UI colors in `tailwind.config.js`
- Share your app with friends and family!

---

**Questions?** Open an issue on GitHub or check the main README.md for detailed documentation.
