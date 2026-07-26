# Deployment Guide - Netlify & Vercel Integration

Follow this guide to deploy Reem Tofik's portfolio website to **Netlify** or **Vercel** and connect it to a Git repository for automatic updates (CI/CD).

---

## Method 1: Git & Netlify Integration (Recommended)
This approach sets up a continuous deployment workflow. Every time you push code changes to GitHub, Netlify will automatically update your live site!

### Step 1: Initialize Git Locally
1. Open your terminal in the `portfolio` directory.
2. Run the following commands to initialize Git, stage your files, and commit them:
   ```bash
   git init
   git add .
   git commit -m "initial: create LinkedIn-style developer portfolio"
   ```

### Step 2: Push to GitHub
1. Go to [GitHub](https://github.com) and log in.
2. Click **New Repository** at the top right.
3. Set the repository name (e.g. `portfolio`) and choose Public or Private. Do not initialize with a README.
4. Run the commands provided by GitHub under "...or push an existing repository from the command line" in your local terminal:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
   *(Be sure to replace `YOUR_USERNAME` with your actual GitHub username).*

### Step 3: Connect GitHub to Netlify
1. Go to [Netlify](https://www.netlify.com) and log in or sign up.
2. Click the **Add new site** button and select **Import an existing project**.
3. Choose **GitHub** as your Git provider and authorize Netlify.
4. Select your `portfolio` repository from the list.
5. In the configuration options:
   - **Branch to deploy**: `main`
   - **Build command**: *Leave empty* (this is a static vanilla JS site, no build is needed!)
   - **Publish directory**: `.` (or leave empty, which defaults to the root directory)
6. Click **Deploy site**.
7. Once finished, Netlify will provide a random URL (e.g., `https://wonderful-cookies-12345.netlify.app`). You can customize this domain in **Site settings** > **Domain management**.

---

## Method 2: Git & Vercel Integration
If you prefer Vercel, you can set it up similarly:

1. Go to [Vercel](https://vercel.com) and log in.
2. Click **Add New** > **Project**.
3. Import your `portfolio` repository from GitHub.
4. In the Project Configuration, keep the default settings:
   - **Framework Preset**: `Other`
   - **Root Directory**: `./`
   - **Build Command**: *Leave blank*
   - **Output Directory**: *Leave blank*
5. Click **Deploy**. Vercel will build and assign you a `.vercel.app` domain.

---

## Method 3: Netlify Drag & Drop (Fastest for instant test)
If you want to view your website live instantly without setting up Git first:
1. Open [Netlify Drop](https://app.netlify.com/drop).
2. Drag the entire `portfolio` folder from your file explorer and drop it into the designated box on the webpage.
3. Your site will be deployed globally in less than 5 seconds!
