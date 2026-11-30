# Danniel Serrano — Professional Portfolio Website

Modern, responsive developer portfolio tailored for **Danniel Serrano**, Computer Science Student majoring in Software Development at Bataan Peninsula State University, actively seeking a **240+ Hour OJT / Internship Placement**.

---

## 🚀 Live Deployment Guide (How to Get Your Shareable Link)

You have two simple, 100% free ways to make this portfolio live and shareable with hiring managers and internship coordinators:

### Option 1: GitHub Pages (Recommended — Permanent & Free)
Your GitHub profile is: **[github.com/dannie11s](https://github.com/dannie11s)**

1. **Create a new repository on GitHub:**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `portfolio` (or `dannie11s.github.io` for a root URL)
   - Set visibility to **Public**
   - Click **Create repository**

2. **Push your code from this folder:**
   Open terminal / PowerShell in this folder and run:
   ```bash
   git remote add origin https://github.com/dannie11s/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - On GitHub, go to your repository **Settings** → **Pages** (under Code and automation).
   - Under **Build and deployment** → **Branch**, select `main` and `/ (root)`.
   - Click **Save**.
   - In 1–2 minutes, your website is live at:
     👉 **`https://dannie11s.github.io/portfolio/`**

---

### Option 2: Vercel (1-Click Instant Deploy)
Since you already have experience deploying on Vercel:
1. Go to [vercel.com/new](https://vercel.com/new).
2. Connect your GitHub account and import your `portfolio` repository (or drag-and-drop this folder).
3. Click **Deploy**.
4. You will instantly receive a shareable link like:
   👉 **`https://danniel-portfolio.vercel.app`**

---

## 📁 Project Structure

- `index.html` — Semantic, responsive portfolio layout featuring hero section, OJT availability badge, SuGuard capstone showcase, skills matrix, verified certifications, and contact form.
- `style.css` — Modern glassmorphism styling, dark/light theme switching, smooth animations, and responsive breakpoints.
- `script.js` — Theme toggle persistence (`localStorage`), mobile navigation drawer, SuGuard modal, quick copy-to-clipboard buttons, and mailto form handler.
- `profile.jpg` — Extracted high-resolution professional headshot from your resume.
- `Danniel_Serrano_CV.pdf` — Your resume PDF attached directly to the "Download CV / Resume" button.

---

## 🛠️ Local Preview

To preview the website locally on your computer:
- Simply double-click `index.html` to open it in your default browser.
- Or run a lightweight local server:
  ```bash
  npx serve .
  ```
