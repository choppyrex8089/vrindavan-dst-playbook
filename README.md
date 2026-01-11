# Vrindavan SEZ Launch - DST Strategy & Operations Playbook

🎯 **Interactive Web Presentation for Direct Sales Team Operations**

## 📋 Table of Contents

1. [Overview](#overview)
2. [What's Included](#whats-included)
3. [GitHub Pages Setup](#github-pages-setup)
4. [Alternative Hosting Options](#alternative-hosting-options)
5. [File Structure](#file-structure)
6. [Features](#features)
7. [Customization](#customization)
8. [Troubleshooting](#troubleshooting)

---

## 🌟 Overview

This is a complete, interactive web presentation designed for the HOABL Direct Sales Team for the Vrindavan SEZ launch. It includes 9 fully functional HTML slides with premium HOABL branding, interactive elements, and operational frameworks.

**Key Features:**
- ✅ No login required - publicly accessible
- ✅ Fully interactive (expandable sections, hover effects, tooltips)
- ✅ Mobile-responsive design
- ✅ Premium HOABL gold & white branding
- ✅ Keyboard navigation support
- ✅ Embedded resource links (HCC workbook, priming script)

---

## 📦 What's Included

```
vrindavan-dst-playbook/
├── index.html          # Landing page with navigation to all slides
├── slide1.html         # Cover & Introduction
├── slide2.html         # Interactive Agenda
├── slide3.html         # Process Flow (expandable stages)
├── slide4.html         # Priming Framework (click-to-expand script)
├── slide5.html         # Lead Scoring Matrix (color-coded)
├── slide6.html         # DST Scoring Criteria
├── slide7.html         # Bookings & Tracking
├── slide8.html         # Daily Cadence
├── slide9.html         # Weekly Stakeholder Cadence
├── navigation.js       # Navigation controls (Prev/Next/Home)
└── README.md          # This file
```

---

## 🚀 GitHub Pages Setup

### **Step 1: Create a GitHub Account**

If you don't have a GitHub account:
1. Go to https://github.com
2. Click "Sign up"
3. Follow the registration process

### **Step 2: Create a New Repository**

1. **Log in to GitHub**
2. **Click the "+" icon** in the top right corner
3. **Select "New repository"**
4. **Fill in repository details:**
   - **Repository name:** `vrindavan-dst-playbook` (or any name you prefer)
   - **Description:** "Vrindavan SEZ Launch - DST Strategy & Operations Playbook"
   - **Visibility:** Choose "Public" (required for free GitHub Pages)
   - **Initialize:** ✅ Check "Add a README file"
5. **Click "Create repository"**

### **Step 3: Upload Your Files**

**Method A: Drag & Drop (Easiest)**

1. In your repository, click **"Add file" → "Upload files"**
2. **Drag and drop ALL files** from your `vrindavan-dst-playbook` folder:
   - index.html
   - slide1.html through slide9.html
   - navigation.js
3. **Commit message:** "Add presentation files"
4. Click **"Commit changes"**

**Method B: GitHub CLI (Advanced)**

```bash
cd vrindavan-dst-playbook
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/vrindavan-dst-playbook.git
git push -u origin main
```

### **Step 4: Enable GitHub Pages**

1. In your repository, click **"Settings"** (top navigation)
2. In the left sidebar, click **"Pages"** (under "Code and automation")
3. Under **"Source"**, select **"Deploy from a branch"**
4. Under **"Branch"**, select:
   - Branch: **main** (or **master**)
   - Folder: **/ (root)**
5. Click **"Save"**
6. **Wait 2-5 minutes** for deployment

### **Step 5: Access Your Presentation**

Your presentation will be available at:

```
https://YOUR-USERNAME.github.io/vrindavan-dst-playbook/
```

**Example:** If your GitHub username is `hoabl-sales`, the URL would be:
```
https://hoabl-sales.github.io/vrindavan-dst-playbook/
```

**✅ Success!** Your presentation is now live and publicly accessible.

---

## 🌐 Alternative Hosting Options

### **Option 1: Netlify (Drag & Drop)**

1. Go to https://www.netlify.com
2. Sign up for a free account
3. Drag the entire `vrindavan-dst-playbook` folder onto the Netlify homepage
4. Get instant deployment with a URL like: `https://vrindavan-dst.netlify.app`

### **Option 2: Vercel**

1. Go to https://vercel.com
2. Sign up with GitHub
3. Import your repository
4. Auto-deployment with URL like: `https://vrindavan-dst-playbook.vercel.app`

### **Option 3: Your Company Server**

1. Upload all files to your web server
2. Access via: `https://yourdomain.com/vrindavan-dst-playbook/`

---

## 📁 File Structure Explained

### **index.html**
Landing page with:
- Welcome message
- Navigation cards for all 9 slides
- Premium HOABL branding
- Mobile-responsive grid layout

### **slide1.html - slide9.html**
Individual presentation slides:
- Slide 1: Animated cover page
- Slide 2: Interactive agenda with clickable cards
- Slide 3: Process flow with expandable stages + HCC workbook link
- Slide 4: Priming checklist + click-to-expand script preview + priming script link
- Slide 5: Color-coded lead scoring matrix
- Slide 6: DST scoring criteria and interpretation
- Slide 7: Booking and tracking split-screen
- Slide 8: Daily cadence tables
- Slide 9: Weekly stakeholder meetings with hover tooltips

### **navigation.js**
Adds to every slide:
- ⬅️ Previous button
- ➡️ Next button
- 🏠 Home button
- Slide counter (e.g., "Slide 3 of 9")
- Keyboard navigation (arrow keys, Escape/Home)

---

## ✨ Features

### **Interactive Elements**

1. **Expandable Sections** (Slide 3, 4)
   - Click headers to expand/collapse content
   - Smooth animations

2. **Hover Tooltips** (Slide 9)
   - Hover over stakeholder names
   - See full names and roles

3. **Click-to-Expand Script** (Slide 4)
   - Preview priming script without leaving slide
   - 5 detailed script sections

4. **Embedded Links**
   - HCC Workbook (Slide 3)
   - Priming Script Document (Slide 4)
   - Open in new tabs

5. **Color-Coded Matrix** (Slide 5)
   - Visual lead scoring guide
   - Green to red gradient

### **Navigation**

- **Previous/Next Buttons:** Navigate between slides
- **Home Button:** Return to landing page
- **Keyboard Shortcuts:**
  - ← Previous slide
  - → Next slide
  - Home/Escape: Return to index
- **Slide Counter:** Always know your position

### **Mobile-Responsive**

- Optimized layouts for:
  - Desktop (1200px+)
  - Tablet (768px - 1199px)
  - Mobile (< 768px)
- Touch-friendly buttons
- Responsive tables and grids

---

## 🎨 Customization

### **Changing Colors**

To change the gold color throughout:

1. Open any `.html` file
2. Find all instances of `#C5A059` (primary gold)
3. Replace with your color code
4. Also update `#D4AF37` (secondary gold)

**Example:**
```css
background: linear-gradient(135deg, #YOUR-COLOR-1 0%, #YOUR-COLOR-2 100%);
```

### **Updating Content**

1. Open the relevant slide HTML file
2. Find the section you want to edit
3. Modify the text between HTML tags
4. Save and re-upload to GitHub

### **Adding Slides**

1. Copy an existing slide (e.g., `slide9.html`)
2. Rename to `slide10.html`
3. Update content
4. Add navigation card to `index.html`
5. Update `totalSlides` in `navigation.js` (line 7)

---

## 🔧 Troubleshooting

### **Issue: GitHub Pages shows 404 error**

**Solutions:**
1. Wait 5-10 minutes after enabling GitHub Pages
2. Check that `index.html` is in the root directory
3. Verify branch is set to `main` (not `master`)
4. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

### **Issue: Fonts not loading**

**Solutions:**
1. Check internet connection (fonts load from Google Fonts CDN)
2. If offline access needed, download fonts locally
3. Add font files to repository and update CSS `@font-face` rules

### **Issue: Navigation buttons not working**

**Solutions:**
1. Ensure `navigation.js` is in the same folder as HTML files
2. Check browser console for JavaScript errors (F12)
3. Verify all slide files are named correctly (slide1.html, slide2.html, etc.)

### **Issue: Links to HCC workbook/priming script not working**

**Solutions:**
1. Check that URLs are still valid
2. Update links in slide3.html and slide4.html if SharePoint links change
3. Ensure network has access to SharePoint/external files

### **Issue: Mobile layout looks broken**

**Solutions:**
1. Test on actual device (not just browser resize)
2. Clear mobile browser cache
3. Check viewport meta tag is present: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`

---

## 📞 Support & Updates

### **How to Update Content**

1. **Edit locally:** Modify HTML files on your computer
2. **Re-upload:** Use GitHub's "Upload files" feature to replace old files
3. **Commit:** Write a description of changes
4. **Wait:** GitHub Pages rebuilds automatically (1-2 minutes)

### **Version Control Best Practices**

- Use descriptive commit messages
- Test changes locally before uploading
- Keep backup copies of original files
- Document major changes in commit descriptions

---

## 📊 Analytics (Optional)

To track usage, add Google Analytics:

1. Get tracking code from Google Analytics
2. Add before closing `</head>` tag in all HTML files:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

---

## 🎉 You're All Set!

Your Vrindavan SEZ DST Strategy & Operations Playbook is now:
- ✅ Fully interactive and accessible online
- ✅ Shareable with anyone via a simple URL
- ✅ Mobile-responsive for field operations
- ✅ No login required for your team

**Share this URL with your DST team:**
```
https://YOUR-USERNAME.github.io/vrindavan-dst-playbook/
```

---

## 📝 License

This presentation is proprietary to HOABL. Internal use only.

---

**Created by:** HOABL Strategy & Operations Team  
**Last Updated:** January 2026  
**For Support:** Contact your IT/Operations team
