# HubSpot Deployment Guide for SageInsure Website

## Overview
This guide walks you through deploying the SageInsure website to HubSpot using their CMS Hub.

## Prerequisites
- HubSpot account with CMS Hub access (Marketing Hub Professional or Enterprise)
- Access to Website Pages and File Manager
- All website files from the `sageinsure_website` directory

---

## Deployment Method: Custom Coded Landing Page

This is the recommended approach for deploying the complete SageInsure website to HubSpot.

### Step 1: Upload Images to HubSpot File Manager

1. **Log in to HubSpot**
   - Navigate to **Marketing → Files and Templates → Files**

2. **Create Folder Structure**
   - Click "Create folder"
   - Create a folder named `sageinsure`
   - Inside `sageinsure`, create two subfolders:
     - `images` (for logo and branding)
     - `search_images` (for content images)

3. **Upload Images**
   - Navigate into `sageinsure/images` folder
   - Click "Upload files"
   - Upload all files from your local `images` folder:
     - `sageinsure_logo.png`
     - `sageinsure_favicon.png`
   
   - Navigate into `sageinsure/search_images` folder
   - Click "Upload files"
   - Upload all files from your local `search_images` folder (all .jpg and .png files)

4. **Note Image URLs**
   - After uploading, click on each image
   - Copy the "File URL" for each image
   - You'll need these URLs to update the HTML code

### Step 2: Create Custom Coded Landing Page

1. **Create New Page**
   - Navigate to **Marketing → Website → Website Pages**
   - Click "Create" → "Website page"
   - Select "Custom coded page"

2. **Configure Page Settings**
   - **Page name**: SageInsure Home
   - **Page title**: SageInsure - AI-Powered Insurance Assistant
   - **Page URL**: `/` (for homepage) or `/sageinsure` (for custom path)
   - **Meta description**: SageInsure modernizes claims, CX & CRM for Tier 2 insurers with GraphRAG and Multi-Agent AI technology.

3. **Add Favicon**
   - In page settings, under "Advanced options"
   - Upload the favicon or link to the uploaded `sageinsure_favicon.png` from File Manager

### Step 3: Add HTML, CSS, and JavaScript Code

1. **Open the Code Editor**
   - In the page editor, you'll see an HTML code editor
   - You'll need to combine all files into a single HTML document

2. **Insert the Combined Code**
   - Use the file `hubspot-combined.html` (see Step 4 below for creating this)
   - This file combines `index.html`, `styles.css`, and `script.js` into one file
   - Update all image paths to use HubSpot File Manager URLs

3. **Update Image Paths**
   - Replace all local image paths with HubSpot File Manager URLs
   - Example:
     ```html
     <!-- Before -->
     <img src="./images/sageinsure_logo.png" alt="SageInsure Logo">
     
     <!-- After -->
     <img src="https://YOUR-HUBSPOT-DOMAIN.hubspotusercontent-na1.net/hubfs/sageinsure/images/sageinsure_logo.png" alt="SageInsure Logo">
     ```

### Step 4: Prepare Combined HTML File

Create a single HTML file that includes:
- All HTML from `index.html`
- CSS embedded in `<style>` tags
- JavaScript embedded in `<script>` tags

The structure should be:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SageInsure - AI-Powered Insurance Assistant</title>
    
    <!-- External CDN Links -->
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@3.9.1"></script>
    
    <!-- Embedded Custom CSS -->
    <style>
        /* Content from styles.css goes here */
    </style>
</head>
<body>
    <!-- Content from index.html body goes here -->
    
    <!-- Embedded Custom JavaScript -->
    <script>
        // Content from script.js goes here
    </script>
</body>
</html>
```

### Step 5: Update Image References

You need to update all image paths in the HTML. Here's a list of all images used:

**From `images` folder:**
- `./images/sageinsure_logo.png` (appears 3 times)
- `./images/sageinsure_favicon.png` (in meta tag)

**From `search_images` folder:**
- `./search_images/TmTQPhiZ81N3.jpg` (hero background in CSS)
- `./search_images/X9XPtfMILTxE.jpg` (challenges section)
- `./search_images/j7MhxJx4WDzi.png` (solution section)
- `./search_images/ZxmR3qAIbYqx.png` (technology section)
- `./search_images/business_executive.jpg` (team - Parvind)
- `./search_images/maritime_executive.jpg` (team - Chris)
- `./search_images/GYVhMfR8JTqd.jpg` (contact section)

**Update Process:**
1. Upload all images to HubSpot File Manager
2. Get the URL for each image
3. Do a find-and-replace in your combined HTML file:
   - Find: `./images/` → Replace with: `https://YOUR-DOMAIN.hubspotusercontent-na1.net/hubfs/sageinsure/images/`
   - Find: `./search_images/` → Replace with: `https://YOUR-DOMAIN.hubspotusercontent-na1.net/hubfs/sageinsure/search_images/`

### Step 6: Test and Publish

1. **Preview the Page**
   - Click "Preview" to see how the page looks
   - Test all navigation links
   - Test mobile menu functionality
   - Verify all images load correctly
   - Test smooth scrolling between sections

2. **Check Responsive Design**
   - Use preview mode to test desktop, tablet, and mobile views
   - Ensure all charts render correctly
   - Verify buttons and links work

3. **Publish**
   - Once everything looks good, click "Publish"
   - Your website will be live on your HubSpot domain

---

## Alternative: Using HubSpot Drag-and-Drop Editor

If you prefer using HubSpot's drag-and-drop editor:

1. **Create sections as Custom HTML Modules**
   - Each major section (Hero, Challenges, Solution, etc.) can be a separate custom HTML module
   - This allows for easier editing later

2. **Benefits**
   - More flexible for future updates
   - Can use HubSpot's built-in modules alongside custom code
   - Better integration with HubSpot's CMS features

3. **Process**
   - Create a new drag-and-drop page
   - Add Custom HTML modules for each section
   - Copy/paste relevant HTML, CSS, and JS for each section

---

## Setting Up Custom Domain (Optional)

If you want to use a custom domain (e.g., www.sageinsure.ai):

1. **Navigate to Settings**
   - Go to **Settings → Website → Domains & URLs**

2. **Connect Your Domain**
   - Click "Connect a domain"
   - Follow HubSpot's domain connection wizard
   - Update your DNS settings as instructed

3. **Set as Primary**
   - Once connected, set your custom domain as the primary domain
   - All pages will use this domain

---

## Post-Deployment Checklist

- [ ] All images load correctly
- [ ] Navigation menu works (desktop and mobile)
- [ ] Smooth scrolling to sections works
- [ ] Charts render correctly (GraphRAG diagram and funding allocation)
- [ ] Mobile menu toggle works
- [ ] All buttons and links are functional
- [ ] Favicon displays correctly
- [ ] Page loads quickly (check performance)
- [ ] Meta description and title are set
- [ ] LinkedIn links work for team members
- [ ] Responsive design works on all devices

---

## HubSpot-Specific Optimizations

### 1. Add HubSpot Forms (Optional)
Replace the placeholder contact information with a HubSpot form:
- Navigate to **Marketing → Lead Capture → Forms**
- Create a contact form
- Embed it in the Contact section

### 2. Enable HubSpot Tracking
- HubSpot tracking code is automatically added
- Track page views, form submissions, and visitor behavior

### 3. SEO Settings
- In page settings, optimize:
  - Meta title (60 characters max)
  - Meta description (155 characters max)
  - Page URL (SEO-friendly)
  - Canonical URL

### 4. Add HubSpot CTAs
- Create tracked CTAs (Call-to-Action buttons)
- Replace static buttons with HubSpot CTA modules
- Track clicks and conversions

---

## Troubleshooting

### Images Not Loading
- **Issue**: Images show broken links
- **Solution**: Verify File Manager URLs are correct and files are published
- **Check**: Ensure files are not in a private folder

### JavaScript Not Working
- **Issue**: Charts don't render, animations don't work
- **Solution**: Check browser console for errors
- **Verify**: Chart.js CDN is loading correctly

### Styling Issues
- **Issue**: Page looks different than expected
- **Solution**: Check that Tailwind CSS CDN is loading
- **Verify**: Custom CSS is properly embedded in `<style>` tags

### Mobile Menu Not Working
- **Issue**: Mobile menu doesn't toggle
- **Solution**: Ensure JavaScript is in `<script>` tags at the end of body
- **Check**: IDs match between HTML and JavaScript

### Charts Not Rendering
- **Issue**: Canvas elements are empty
- **Solution**: Verify Chart.js is loaded before your custom script
- **Check**: Canvas elements have correct IDs

---

## Maintenance and Updates

### Updating Content
1. Go to **Marketing → Website → Website Pages**
2. Find your SageInsure page
3. Click "Edit" to modify content
4. Preview changes before publishing
5. Click "Publish" to make changes live

### Updating Images
1. Upload new images to File Manager
2. Copy new image URLs
3. Update references in the page code
4. Publish changes

### Analytics and Performance
- Use HubSpot's built-in analytics to track:
  - Page views
  - Visitor behavior
  - Conversion rates
  - Traffic sources

---

## Additional Resources

- [HubSpot CMS Documentation](https://developers.hubspot.com/docs/cms)
- [HubSpot File Manager Guide](https://knowledge.hubspot.com/files/use-the-file-manager)
- [HubSpot Custom Pages](https://knowledge.hubspot.com/website-pages/create-and-edit-pages)

---

## Support Contacts

For HubSpot support:
- HubSpot Support: https://help.hubspot.com
- HubSpot Community: https://community.hubspot.com
- HubSpot Academy: https://academy.hubspot.com

---

**Next Step**: I will create a combined HTML file for you with all the code merged together, ready to paste into HubSpot's custom coded page editor.






