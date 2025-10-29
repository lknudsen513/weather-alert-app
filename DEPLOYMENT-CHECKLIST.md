# Deployment Checklist ✓

Use this checklist to ensure you complete all deployment steps correctly.

## Pre-Deployment

- [ ] I have a GitHub account
- [ ] I have a Vercel account
- [ ] I have a Supabase account
- [ ] I have the project files downloaded/cloned

---

## Supabase Setup

- [ ] Created a new Supabase project
- [ ] Waited for project initialization to complete (~2 minutes)
- [ ] Opened SQL Editor
- [ ] Ran the `supabase-setup.sql` script
- [ ] Verified "Success" message appeared
- [ ] Went to Settings → API
- [ ] Copied and saved Project URL
- [ ] Copied and saved anon/public key
- [ ] (Optional) Verified table exists in Table Editor → alert_searches

---

## GitHub Setup

- [ ] Created a new GitHub repository
- [ ] Initialized git in the project folder (`git init`)
- [ ] Added all files (`git add .`)
- [ ] Made initial commit (`git commit -m "Initial commit"`)
- [ ] Added remote origin (`git remote add origin ...`)
- [ ] Pushed to GitHub (`git push -u origin main`)
- [ ] Verified files appear on GitHub.com

---

## Vercel Deployment

- [ ] Signed in to Vercel
- [ ] Clicked "Add New" → "Project"
- [ ] Selected my GitHub repository
- [ ] Added environment variable: `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Added environment variable: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Clicked "Deploy"
- [ ] Waited for deployment to complete
- [ ] Saw "Congratulations" success message
- [ ] Clicked "Visit" to view live app

---

## Testing

- [ ] App loads without errors
- [ ] Entered a valid ZIP code (e.g., 90210)
- [ ] Clicked "Search Alerts" button
- [ ] Saw results (alerts or "All Clear" message)
- [ ] Tested filtering if alerts exist
- [ ] Tested on mobile device or browser mobile view
- [ ] Checked browser console (F12) for any errors

---

## Post-Deployment (Optional)

- [ ] Added custom domain in Vercel settings
- [ ] Shared app URL with friends/family
- [ ] Checked Supabase Table Editor to see search data
- [ ] Bookmarked app URL for easy access
- [ ] Added project to portfolio/resume

---

## Troubleshooting Steps

If something goes wrong:

1. **Check Vercel Environment Variables**
   - Settings → Environment Variables
   - Verify both variables are set correctly
   - Redeploy if you made changes

2. **Verify Supabase Setup**
   - Table Editor → Check if `alert_searches` table exists
   - SQL Editor → Re-run setup script if needed

3. **Check Deployment Logs**
   - Vercel Dashboard → Deployments → Click on latest deployment → Logs
   - Look for error messages

4. **Test Locally First**
   - Create `.env.local` file with your credentials
   - Run `npm install` then `npm run dev`
   - Test at http://localhost:3000

5. **Common Issues**
   - ❌ "Unable to retrieve weather data" → Try different ZIP codes
   - ❌ Database errors → Check environment variables
   - ❌ Build fails → Check for TypeScript errors locally
   - ❌ 404 errors → Ensure files pushed to GitHub correctly

---

## Success Criteria

Your deployment is successful when:

✅ App is accessible at your Vercel URL  
✅ ZIP code search returns results  
✅ No errors in browser console  
✅ Searches are being saved to Supabase  
✅ Filters work correctly  
✅ App is responsive on mobile  

---

## Need Help?

- 📖 Read the full README.md
- 🚀 Check QUICKSTART.md
- 🔍 Review error messages in browser console
- 📊 Check Vercel deployment logs
- 💾 Verify data in Supabase Table Editor

---

**Date Deployed:** _______________

**App URL:** _______________

**Notes:** 

_______________________________________________________________

_______________________________________________________________

_______________________________________________________________
