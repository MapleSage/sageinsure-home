# Image Path Reference for HubSpot Deployment

## Instructions

After uploading all images to HubSpot File Manager, you'll need to replace all instances of `HUBSPOT_URL` in the `hubspot-combined.html` file with your actual HubSpot File Manager base URL.

### Your HubSpot File Manager URL Format:
```
https://YOUR-HUBSPOT-ID.hubspotusercontent-na1.net/hubfs
```

**Example:**
If your HubSpot Portal ID is `12345678`, your base URL would be:
```
https://12345678.hubspotusercontent-na1.net/hubfs
```

### How to Find Your HubSpot File Manager URL:

1. Upload one image to HubSpot File Manager
2. Click on the uploaded image
3. Copy the "File URL" shown
4. The base URL is everything before `/sageinsure/`

---

## Images to Upload and Their Paths

### Folder: `sageinsure/images/` (2 files)

1. **sageinsure_logo.png**
   - Upload to: HubSpot File Manager → sageinsure → images
   - Final URL: `HUBSPOT_URL/sageinsure/images/sageinsure_logo.png`
   - Used: 4 times (navbar, hero, footer, mobile)

2. **sageinsure_favicon.png**
   - Upload to: HubSpot File Manager → sageinsure → images
   - Final URL: `HUBSPOT_URL/sageinsure/images/sageinsure_favicon.png`
   - Used: 1 time (favicon in head)

---

### Folder: `sageinsure/search_images/` (7 files)

1. **TmTQPhiZ81N3.jpg** (Hero background)
   - Upload to: HubSpot File Manager → sageinsure → search_images
   - Final URL: `HUBSPOT_URL/sageinsure/search_images/TmTQPhiZ81N3.jpg`
   - Used: 1 time (hero section background in CSS)

2. **X9XPtfMILTxE.jpg** (Insurance Industry Trends)
   - Upload to: HubSpot File Manager → sageinsure → search_images
   - Final URL: `HUBSPOT_URL/sageinsure/search_images/X9XPtfMILTxE.jpg`
   - Used: 1 time (challenges section)

3. **j7MhxJx4WDzi.png** (AI Solution)
   - Upload to: HubSpot File Manager → sageinsure → search_images
   - Final URL: `HUBSPOT_URL/sageinsure/search_images/j7MhxJx4WDzi.png`
   - Used: 1 time (solution section)

4. **ZxmR3qAIbYqx.png** (Knowledge Graph Visualization)
   - Upload to: HubSpot File Manager → sageinsure → search_images
   - Final URL: `HUBSPOT_URL/sageinsure/search_images/ZxmR3qAIbYqx.png`
   - Used: 1 time (technology section)

5. **business_executive.jpg** (Parvind Dutta photo)
   - Upload to: HubSpot File Manager → sageinsure → search_images
   - Final URL: `HUBSPOT_URL/sageinsure/search_images/business_executive.jpg`
   - Used: 1 time (team section)

6. **maritime_executive.jpg** (Chris Thor Illum photo)
   - Upload to: HubSpot File Manager → sageinsure → search_images
   - Final URL: `HUBSPOT_URL/sageinsure/search_images/maritime_executive.jpg`
   - Used: 1 time (team section)

7. **GYVhMfR8JTqd.jpg** (Marine Insurance Partnership)
   - Upload to: HubSpot File Manager → sageinsure → search_images
   - Final URL: `HUBSPOT_URL/sageinsure/search_images/GYVhMfR8JTqd.jpg`
   - Used: 1 time (contact section)

---

## Quick Find & Replace Guide

Once you have your HubSpot Portal ID, do a global find and replace in `hubspot-combined.html`:

**Find:**
```
HUBSPOT_URL
```

**Replace with:**
```
https://YOUR-PORTAL-ID.hubspotusercontent-na1.net/hubfs
```

**Example:**
If your Portal ID is `12345678`, replace with:
```
https://12345678.hubspotusercontent-na1.net/hubfs
```

---

## Verification Checklist

After uploading and updating paths, verify these elements load correctly:

- [ ] Logo in navigation bar
- [ ] Logo in hero section
- [ ] Logo in footer
- [ ] Favicon in browser tab
- [ ] Hero section background image
- [ ] Challenges section image
- [ ] Solution section image
- [ ] Technology section image (Knowledge Graph)
- [ ] Team member photo - Parvind Dutta
- [ ] Team member photo - Chris Thor Illum
- [ ] Contact section image

---

## Alternative: Use HubSpot's CDN Path

If you prefer, HubSpot also provides a shorter CDN path format after uploading:

```
//cdn2.hubspot.net/hubfs/PORTAL-ID/sageinsure/images/filename.png
```

However, the full URL format is more reliable and easier to work with.

---

## Notes

- All images maintain their original filenames
- The folder structure (`sageinsure/images/` and `sageinsure/search_images/`) keeps assets organized
- HubSpot File Manager supports .jpg, .jpeg, and .png files
- Images are automatically optimized by HubSpot's CDN
- All uploaded images are publicly accessible once published

---

## Total Images to Upload

- **2 images** in `images` folder (logo and favicon)
- **7 images** in `search_images` folder (content images)
- **9 total images**

---

## File Size Recommendations

For optimal performance on HubSpot:
- Logo images: < 100 KB
- Background images: < 500 KB
- Content images: < 300 KB
- Favicon: < 50 KB

If your images are larger, consider compressing them before uploading using tools like:
- TinyPNG (https://tinypng.com/)
- Squoosh (https://squoosh.app/)
- ImageOptim (for Mac)






