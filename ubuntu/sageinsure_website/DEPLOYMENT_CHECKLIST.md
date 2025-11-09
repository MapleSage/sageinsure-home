# HubSpot Deployment Checklist

## Quick Start Guide for SageInsure Website Deployment

---

## ✅ Step 1: Upload Images to HubSpot File Manager

### 1.1 Create Folder Structure
- [ ] Log into HubSpot
- [ ] Go to **Marketing → Files and Templates → Files**
- [ ] Click **"Create folder"** → Name it `sageinsure`
- [ ] Inside `sageinsure`, create folder `images`
- [ ] Inside `sageinsure`, create folder `search_images`

### 1.2 Upload Images to `images` folder
Navigate to: `sageinsure/images/`
- [ ] Upload `sageinsure_logo.png`
- [ ] Upload `sageinsure_favicon.png`

### 1.3 Upload Images to `search_images` folder
Navigate to: `sageinsure/search_images/`
- [ ] Upload `TmTQPhiZ81N3.jpg`
- [ ] Upload `X9XPtfMILTxE.jpg`
- [ ] Upload `j7MhxJx4WDzi.png`
- [ ] Upload `ZxmR3qAIbYqx.png`
- [ ] Upload `business_executive.jpg`
- [ ] Upload `maritime_executive.jpg`
- [ ] Upload `GYVhMfR8JTqd.jpg`

### 1.4 Get Your HubSpot File Manager URL
- [ ] Click on any uploaded image
- [ ] Copy the **"File URL"**
- [ ] Note your Portal ID from the URL (e.g., `12345678` from `https://12345678.hubspotusercontent-na1.net/hubfs/...`)

---

## ✅ Step 2: Prepare the HTML File

### 2.1 Update Image Paths
- [ ] Open `hubspot-combined.html` in a text editor
- [ ] Find and replace all instances:
  - **Find:** `HUBSPOT_URL`
  - **Replace:** `https://YOUR-PORTAL-ID.hubspotusercontent-na1.net/hubfs`
  - (Replace YOUR-PORTAL-ID with your actual Portal ID)
- [ ] Save the file

### 2.2 Review the Code
- [ ] Verify all `HUBSPOT_URL` instances are replaced
- [ ] Check that external CDN links are intact (Tailwind, Font Awesome, Chart.js)
- [ ] Ensure no syntax errors

---

## ✅ Step 3: Create HubSpot Page

### 3.1 Create New Page
- [ ] Go to **Marketing → Website → Website Pages**
- [ ] Click **"Create"** → **"Website page"**
- [ ] Select **"Custom coded page"**

### 3.2 Configure Page Settings
- [ ] **Page name:** `SageInsure Home`
- [ ] **Page title:** `SageInsure - AI-Powered Insurance Assistant`
- [ ] **Page URL:** `/` (for homepage) or `/sageinsure`
- [ ] **Meta description:** `SageInsure modernizes claims, CX & CRM for Tier 2 insurers with GraphRAG and Multi-Agent AI technology.`

### 3.3 Add the Code
- [ ] Open the HTML code editor in HubSpot
- [ ] Copy the entire contents of `hubspot-combined.html`
- [ ] Paste into the HubSpot page editor
- [ ] Save the page

---

## ✅ Step 4: Test Before Publishing

### 4.1 Preview the Page
- [ ] Click **"Preview"** button
- [ ] Check that the page loads correctly
- [ ] Verify all images load (no broken images)

### 4.2 Test Navigation
- [ ] Test desktop navigation menu
- [ ] Test mobile menu (hamburger icon)
- [ ] Click each navigation link (Home, Challenges, Solution, etc.)
- [ ] Verify smooth scrolling works

### 4.3 Test Responsive Design
- [ ] Preview on Desktop view
- [ ] Preview on Tablet view
- [ ] Preview on Mobile view
- [ ] Check that layout adjusts properly

### 4.4 Test Interactive Elements
- [ ] Verify GraphRAG chart renders
- [ ] Verify Funds Allocation chart renders
- [ ] Test "Learn More" button (scrolls to solution)
- [ ] Test "Get Started" button (scrolls to contact)
- [ ] Test LinkedIn links for team members
- [ ] Test scroll-to-top button (appears after scrolling)

### 4.5 Check Performance
- [ ] Page loads in under 3 seconds
- [ ] No console errors (open browser developer tools)
- [ ] All animations work smoothly

---

## ✅ Step 5: Publish

### 5.1 Final Checks
- [ ] All content is correct
- [ ] All images are visible
- [ ] All links work
- [ ] Mobile menu works
- [ ] Charts display correctly

### 5.2 Publish the Page
- [ ] Click **"Publish"** button
- [ ] Confirm publication
- [ ] Note the live URL

### 5.3 Post-Publication Testing
- [ ] Visit the live page
- [ ] Test on actual mobile device
- [ ] Share with team for review

---

## ✅ Step 6: Optional - Set Up Custom Domain

### 6.1 Connect Custom Domain (Optional)
- [ ] Go to **Settings → Website → Domains & URLs**
- [ ] Click **"Connect a domain"**
- [ ] Follow the domain connection wizard
- [ ] Update DNS settings as instructed
- [ ] Wait for DNS propagation (can take up to 48 hours)

### 6.2 Set as Primary Domain
- [ ] Set custom domain as primary
- [ ] Update page URL if needed
- [ ] Test the custom domain URL

---

## ✅ Step 7: HubSpot Optimizations (Optional)

### 7.1 SEO Settings
- [ ] Add structured data if needed
- [ ] Verify meta tags
- [ ] Add alt text to images
- [ ] Check page load speed

### 7.2 Add HubSpot Form (Optional)
- [ ] Create a contact form in HubSpot
- [ ] Replace contact info section with embedded form
- [ ] Test form submissions

### 7.3 Set Up Analytics
- [ ] Verify HubSpot tracking is active
- [ ] Set up conversion goals
- [ ] Create dashboard for page analytics

### 7.4 Add CTAs (Optional)
- [ ] Create tracked CTA buttons
- [ ] Replace static buttons with HubSpot CTAs
- [ ] Monitor CTA performance

---

## 🚨 Troubleshooting Common Issues

### Images Not Loading
- **Issue:** Broken image links
- **Solution:** Verify File Manager URLs are correct
- **Check:** Ensure images are published in File Manager

### JavaScript Errors
- **Issue:** Charts not rendering
- **Solution:** Check browser console for errors
- **Verify:** Chart.js CDN is loading

### Mobile Menu Not Working
- **Issue:** Hamburger menu doesn't toggle
- **Solution:** Check JavaScript is properly embedded
- **Verify:** Element IDs match between HTML and JS

### Styling Issues
- **Issue:** Page looks broken
- **Solution:** Verify Tailwind CSS CDN is loading
- **Check:** Custom CSS is in `<style>` tags

---

## 📊 Success Metrics to Track

After deployment, monitor:
- [ ] Page views
- [ ] Average time on page
- [ ] Bounce rate
- [ ] Button click rates
- [ ] Form submissions (if added)
- [ ] Mobile vs desktop traffic
- [ ] Traffic sources

---

## 📞 Support Resources

- **HubSpot Support:** https://help.hubspot.com
- **HubSpot Community:** https://community.hubspot.com
- **HubSpot Academy:** https://academy.hubspot.com
- **Technical Support:** Available via HubSpot chat

---

## ✨ Deployment Complete!

Once all items are checked, your SageInsure website is live on HubSpot!

**Share the URL with:**
- [ ] Team members
- [ ] Stakeholders
- [ ] Investors
- [ ] Marketing team

**Next Steps:**
- [ ] Monitor analytics
- [ ] Gather feedback
- [ ] Plan content updates
- [ ] Consider A/B testing
- [ ] Integrate with HubSpot CRM

---

**Deployment Date:** _______________

**Deployed By:** _______________

**Live URL:** _______________

**Custom Domain (if applicable):** _______________

---

## 🎉 Congratulations!

Your SageInsure website is now live on HubSpot and ready to showcase your AI-powered insurance solutions to the world!






