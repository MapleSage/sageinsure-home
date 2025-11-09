# Deployment Instructions for SageInsure Website

This document provides instructions for deploying the SageInsure static website to Azure Static Web Apps, AWS S3/CloudFront, Cloudflare Pages, or HubSpot.

## 1. Azure Static Web Apps

Azure Static Web Apps (SWA) is an Azure-native hosting platform tailored for single page applications. It provides a global CDN, free SSL, integrated authentication, and optional serverless APIs. The instructions below assume you already have an Azure subscription with sufficient permissions and have the Azure CLI installed on your Ubuntu environment.

### Prerequisites
- Azure CLI 2.50.0 or later installed (`az version`)
- Logged into Azure CLI (`az login`)
- An Azure resource group (you can create one during setup)
- Optional: GitHub repository for CI/CD

### Option A: Quick local deploy (no CI/CD)

1. **Set variables** (update the values to match your environment):
   ```bash
   RESOURCE_GROUP="sageinsure-rg"
   STATIC_SITE_NAME="sageinsure-spa"
   LOCATION="eastus2"  # pick any SWA-supported region
   SOURCE_PATH="/Volumes/Macintosh HD Ext./Developer/sageinsure-home/ubuntu/sageinsure_website"
   ```

2. **Create the resource group** (skip if it already exists):
   ```bash
   az group create --name "$RESOURCE_GROUP" --location "$LOCATION"
   ```

3. **Create the Static Web App and deploy from local files**:
   ```bash
   az staticwebapp create \
     --name "$STATIC_SITE_NAME" \
     --resource-group "$RESOURCE_GROUP" \
     --location "$LOCATION" \
     --source "$SOURCE_PATH" \
     --app-location "." \
     --output-location "." \
     --sku Free
   ```
   - The command zips the contents of the source folder and pushes them directly.
   - When the command finishes it returns the production hostname (e.g., `https://sageinsure-spa.azurestaticapps.net`).

4. **Configure fallback routing** (optional but recommended for client-side routing):
   - Create a file named `staticwebapp.config.json` in the website root with:
     ```json
     {
       "navigationFallback": {
         "rewrite": "/index.html",
         "exclude": ["/images/*", "/search_images/*", "/favicon.ico"]
       }
     }
     ```
   - Re-run step 3 (or use `az staticwebapp upload`) to publish the config.

5. **Custom domain & SSL** (after initial deploy):
   ```bash
   az staticwebapp hostname set \
     --name "$STATIC_SITE_NAME" \
     --resource-group "$RESOURCE_GROUP" \
     --hostname "www.yourdomain.com"
   ```
   - Follow the DNS instructions that Azure prints (CNAME or TXT for validation).

6. **Optional staging environments**: run `az staticwebapp environment list` to create or manage preview slots.

### Option B: GitHub Actions CI/CD

1. **Commit the site into a GitHub repo** (if not already).
2. **Create the Static Web App (CI/CD mode)**:
   ```bash
   az staticwebapp create \
     --name "$STATIC_SITE_NAME" \
     --resource-group "$RESOURCE_GROUP" \
     --location "$LOCATION" \
     --source "https://github.com/<owner>/<repo>" \
     --branch "main" \
     --app-location "/" \
     --skip-app-build true
   ```
   - Use `--token` if the repo is private and you prefer PAT over the interactive prompt.
   - Azure provisions the SWA resource and writes a GitHub Actions workflow (`.github/workflows/azure-static-web-apps.yml`) back into the repo via a PR.

3. **Adjust the generated workflow**:
   - Ensure the `app_location` is set to `"/"` (repo root).
   - Set `api_location` to `""` and `output_location` to `""` because there is no build step.
   - If you keep `staticwebapp.config.json`, commit it alongside the site files.

4. **Trigger deploys**: pushing to the tracked branch automatically publishes to the production slot. Pull requests deploy to preview environments.

5. **Monitoring**: Use the Azure portal or `az staticwebapp appsettings list` for configuration and `az staticwebapp environment functions show` if you later add backend APIs.

---

## 2. AWS S3 and CloudFront

Deploying a static website on AWS typically involves storing the website files in an S3 bucket and serving them through CloudFront for faster content delivery and SSL/TLS encryption.

### Prerequisites:
- An AWS account.
- AWS CLI installed and configured with appropriate permissions.

### Steps:

1.  **Create an S3 Bucket:**
    -   Go to the S3 console and click "Create bucket".
    -   Choose a unique bucket name (e.g., `sageinsure-website-2025`). This name should ideally match your domain name if you plan to use it as a website endpoint directly.
    -   Choose an AWS Region.
    -   **Uncheck** "Block all public access" and acknowledge the warning.
    -   Click "Create bucket".

2.  **Upload Website Files to S3:**
    -   Navigate to your newly created bucket.
    -   Click "Upload" and then "Add files" or "Add folder".
    -   Upload all the files from the `/home/ubuntu/sageinsure_website` directory (index.html, styles.css, script.js, images folder, search_images folder).
    -   Ensure all files are publicly accessible. You might need to select all uploaded files, go to "Actions" -> "Make public using ACL".

3.  **Configure S3 Bucket for Static Website Hosting:**
    -   In your S3 bucket, go to "Properties" tab.
    -   Scroll down to "Static website hosting" and click "Edit".
    -   Select "Enable" static website hosting.
    -   Set "Index document" to `index.html`.
    -   Set "Error document" to `index.html` (or a custom error page if you create one).
    -   Save changes.

4.  **Add Bucket Policy for Public Access:**
    -   In your S3 bucket, go to "Permissions" tab.
    -   Under "Bucket policy", click "Edit".
    -   Add the following policy, replacing `your-bucket-name` with your actual bucket name:

    ```json
    {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Sid": "PublicReadGetObject",
                "Effect": "Allow",
                "Principal": "*",
                "Action": "s3:GetObject",
                "Resource": "arn:aws:s3:::your-bucket-name/*"
            }
        ]
    }
    ```
    -   Save changes.

5.  **Set up CloudFront Distribution (Recommended for Production):**
    -   Go to the CloudFront console and click "Create distribution".
    -   For "Origin domain", select your S3 bucket from the dropdown.
    -   Set "Viewer protocol policy" to "Redirect HTTP to HTTPS".
    -   For "Default root object", enter `index.html`.
    -   Configure other settings as needed (e.g., CNAMEs for custom domains, SSL certificates).
    -   Click "Create distribution".
    -   Once the distribution is deployed (this can take some time), you will get a CloudFront domain name (e.g., `d12345.cloudfront.net`) which will serve your website over HTTPS.

## 3. Cloudflare Pages

Cloudflare Pages is a JAMstack platform for frontend developers to collaborate and deploy websites. It integrates directly with Git repositories.

### Prerequisites:
- A Cloudflare account.
- Your website files committed to a Git repository (GitHub, GitLab, Bitbucket).

### Steps:

1.  **Connect your Git repository:**
    -   Log in to your Cloudflare dashboard.
    -   Navigate to "Pages" and click "Create a project".
    -   Select your Git provider and authorize Cloudflare.
    -   Choose the repository containing your website files.

2.  **Configure Build Settings:**
    -   **Build command:** Leave empty for static sites.
    -   **Build output directory:** Enter `.` (a single dot, as your files are in the root of the repository).
    -   Click "Save and Deploy".

3.  **Deployment:**
    -   Cloudflare Pages will automatically build and deploy your site. You will get a unique `*.pages.dev` URL.
    -   You can then set up a custom domain if desired.

## 4. HubSpot

Deploying a website on HubSpot typically involves using their CMS Hub. For static files, you can upload them to the File Manager or create custom coded pages/modules.

### Prerequisites:
- A HubSpot account with CMS Hub access.

### Steps (using File Manager for static files):

1.  **Upload Files to File Manager:**
    -   In your HubSpot account, navigate to **Marketing > Files and Templates > Files**.
    -   Click "Upload files" and select all the files and folders from your `/home/ubuntu/sageinsure_website` directory.
    -   Ensure the `index.html` file is in the root of the uploaded folder structure.

2.  **Create a Custom Coded Page (if needed for routing or dynamic content):**
    -   Navigate to **Marketing > Website > Website Pages**.
    -   Click "Create website page" and choose "From scratch" or a custom template.
    -   You can embed your HTML, CSS, and JavaScript directly into custom coded modules or templates within HubSpot.
    -   For a simple static site, you might just link to the `index.html` file uploaded in the File Manager.

3.  **Set up Redirects (if using a custom domain):**
    -   If you have a custom domain connected to HubSpot, you might need to set up redirects from your domain root to the `index.html` file in the File Manager.
    -   Navigate to **Website > Website Pages > URL Redirects**.

**Important Note for HubSpot:** For local development or when external links are not feasible, ensure all HTML, CSS, and JavaScript assets are self-contained and directly provided within the module, rather than linking to external URLs. This website's current structure (with `index.html`, `styles.css`, `script.js` and image folders) is suitable for direct upload to HubSpot's File Manager or for use within custom coded modules if you maintain the relative paths. For more complex HubSpot integrations, you might need to adapt the code into HubSpot's specific module or template syntax. 

--- 

**Next Steps:**

1.  **Download the website files:** I will provide you with a downloadable archive of the `/home/ubuntu/sageinsure_website` directory.
2.  **Choose your deployment platform:** Select AWS, Cloudflare, or HubSpot based on your preference and existing infrastructure.
3.  **Follow the instructions:** Use the steps above to deploy your SageInsure website.

