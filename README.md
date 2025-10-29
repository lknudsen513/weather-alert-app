# Weather Alert Finder 🌤️

A modern, user-friendly web application that helps users search for active weather alerts by ZIP code using the National Weather Service API. The app translates technical weather terminology into plain English and provides actionable guidance.

## Features ✨

- **ZIP Code Search**: Simple search interface for any US ZIP code
- **Plain English Translation**: Converts technical NWS alerts into easy-to-understand language
- **Alert Filtering**: Filter alerts by category (Severe Weather, Flood, Hurricane, Winter Weather, etc.)
- **Real-time Data**: Fetches live data from the National Weather Service API
- **Search History**: Saves all searches to Supabase database for analytics
- **No Authentication Required**: Instant access without sign-up
- **Mobile Responsive**: Works perfectly on all devices

## Tech Stack 🛠️

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **API**: National Weather Service API
- **Hosting**: Vercel
- **Version Control**: GitHub

## Prerequisites 📋

Before deploying, make sure you have accounts with:
- [GitHub](https://github.com) (for version control)
- [Vercel](https://vercel.com) (for hosting)
- [Supabase](https://supabase.com) (for database)

---

## Deployment Guide 🚀

### Step 1: Set Up Supabase Database

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com) and sign in
   - Click "New Project"
   - Fill in project details:
     - Name: `weather-alerts-app` (or your preferred name)
     - Database Password: Create a strong password (save this!)
     - Region: Choose closest to your users
   - Click "Create new project" (takes ~2 minutes)

2. **Create the Database Table**
   - Once your project is ready, click on "SQL Editor" in the left sidebar
   - Click "New Query"
   - Copy and paste this SQL code:

   ```sql
   -- Create the alert_searches table
   CREATE TABLE alert_searches (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     zip_code VARCHAR(5) NOT NULL,
     search_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
     alerts_found INTEGER DEFAULT 0,
     alert_types TEXT[] DEFAULT ARRAY[]::TEXT[]
   );

   -- Create an index for faster queries
   CREATE INDEX idx_alert_searches_zip_code ON alert_searches(zip_code);
   CREATE INDEX idx_alert_searches_timestamp ON alert_searches(search_timestamp DESC);

   -- Enable Row Level Security (RLS)
   ALTER TABLE alert_searches ENABLE ROW LEVEL SECURITY;

   -- Create a policy to allow public inserts (since there's no auth)
   CREATE POLICY "Allow public inserts" ON alert_searches
     FOR INSERT TO anon
     WITH CHECK (true);

   -- Create a policy to allow public reads
   CREATE POLICY "Allow public reads" ON alert_searches
     FOR SELECT TO anon
     USING (true);
   ```

   - Click "Run" or press Ctrl/Cmd + Enter
   - You should see "Success. No rows returned"

3. **Get Your Supabase Credentials**
   - Click on "Settings" (gear icon) in the left sidebar
   - Click on "API" under Project Settings
   - Copy these two values (you'll need them later):
     - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
     - **anon/public key**: `eyJhbGc...` (long string)

### Step 2: Set Up GitHub Repository

1. **Create a New Repository**
   - Go to [github.com](https://github.com) and sign in
   - Click the "+" icon in the top right, then "New repository"
   - Repository name: `weather-alerts-app` (or your choice)
   - Description: "Weather alert search application"
   - Choose "Public" or "Private"
   - Do NOT initialize with README (we already have one)
   - Click "Create repository"

2. **Push Your Code to GitHub**
   
   Open your terminal and navigate to the project folder, then run:

   ```bash
   # Navigate to the project directory
   cd weather-alerts-app

   # Initialize git repository
   git init

   # Add all files
   git add .

   # Make initial commit
   git commit -m "Initial commit: Weather Alerts App"

   # Add your GitHub repository as remote
   # Replace YOUR-USERNAME and YOUR-REPO-NAME with your actual values
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

   **Alternative: If you prefer using GitHub Desktop:**
   - Download [GitHub Desktop](https://desktop.github.com)
   - Click "File" → "Add Local Repository"
   - Select your `weather-alerts-app` folder
   - Click "Publish repository" and follow the prompts

### Step 3: Deploy to Vercel

1. **Import Your Project**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New" → "Project"
   - Click "Import" next to your GitHub repository
   - If you don't see it, click "Adjust GitHub App Permissions" and give access

2. **Configure Environment Variables**
   - Before clicking "Deploy", scroll down to "Environment Variables"
   - Add these two variables:

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL from Step 1.3 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key from Step 1.3 |

3. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for deployment to complete
   - Once done, click "Continue to Dashboard"
   - Click "Visit" to see your live application!

4. **Get Your Live URL**
   - Your app will be live at: `https://your-project-name.vercel.app`
   - You can add a custom domain in Settings → Domains if desired

---

## Local Development Setup 💻

If you want to run the application locally for development:

1. **Clone the Repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   cd weather-alerts-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**
   - Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   - Edit `.env.local` and add your Supabase credentials

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   - Open [http://localhost:3000](http://localhost:3000) in your browser

---

## How It Works 🔧

1. **User enters a ZIP code** and clicks "Search Alerts"
2. **Backend converts ZIP to coordinates** using US Census Geocoding API
3. **Fetches weather alerts** from National Weather Service API for that location
4. **Translates technical terms** to plain English using custom translation logic
5. **Saves search history** to Supabase database
6. **Displays results** with filtering options and actionable guidance

## Project Structure 📁

```
weather-alerts-app/
├── app/
│   ├── api/
│   │   └── alerts/
│   │       └── route.ts          # API endpoint for fetching alerts
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page component
├── lib/
│   ├── nws-utils.ts              # NWS API utilities and translations
│   └── supabase.ts               # Supabase client configuration
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore file
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── postcss.config.js             # PostCSS configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## Database Schema 🗄️

**Table: `alert_searches`**

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key |
| `zip_code` | VARCHAR(5) | The ZIP code searched |
| `search_timestamp` | TIMESTAMP | When the search occurred |
| `alerts_found` | INTEGER | Number of alerts found |
| `alert_types` | TEXT[] | Array of alert categories |

## API Endpoints 🔌

### POST `/api/alerts`

Fetches active weather alerts for a given ZIP code.

**Request Body:**
```json
{
  "zipCode": "10001"
}
```

**Response (Success):**
```json
{
  "zipCode": "10001",
  "location": "New York, NY 10001",
  "alerts": [...],
  "totalAlerts": 2
}
```

**Response (Error):**
```json
{
  "error": "Invalid ZIP code. Please enter a 5-digit US ZIP code."
}
```

## Environment Variables 🔐

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | `https://xxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | `eyJhbGc...` |

## Troubleshooting 🔍

### Common Issues

**1. "Unable to retrieve weather data for this location"**
- The ZIP code may be valid but not recognized by NWS
- Try a nearby ZIP code
- Check if the ZIP code is in US territories

**2. Database errors in console**
- Verify your Supabase credentials in environment variables
- Check if the `alert_searches` table exists in Supabase
- Ensure Row Level Security policies are set up correctly

**3. Build failures on Vercel**
- Check that all environment variables are set correctly
- Ensure there are no TypeScript errors locally (`npm run build`)
- Check Vercel deployment logs for specific errors

**4. No alerts showing when they should exist**
- The NWS API may be experiencing issues
- The ZIP code area may not have active alerts
- Check browser console for API errors

### Getting Help

- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review [Supabase Documentation](https://supabase.com/docs)
- Check [Vercel Documentation](https://vercel.com/docs)
- Review [NWS API Documentation](https://www.weather.gov/documentation/services-web-api)

## Future Enhancements 🚀

Potential features to add:
- Email/SMS alert subscriptions
- Multiple ZIP code tracking
- Historical alert data viewing
- Weather radar integration
- Alert severity trends and statistics
- Share alerts via social media
- PWA support for mobile installation

## License 📄

This project is open source and available for personal and educational use.

## Credits 👏

- Weather data provided by [National Weather Service](https://www.weather.gov/)
- Geocoding by [US Census Bureau](https://geocoding.geo.census.gov/)
- Built with [Next.js](https://nextjs.org/), [Supabase](https://supabase.com/), and [Vercel](https://vercel.com/)

---

**Made with ❤️ for safer communities**

For questions or issues, please open an issue on GitHub.
