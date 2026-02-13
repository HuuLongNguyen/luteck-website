    # Deploying Luteck Website

You have several options to deploy your Next.js application.

## 1. Vercel (Recommended)
This is the easiest way as Vercel created Next.js.

1.  Push your code to a GitHub repository.
2.  Go to [Vercel.com](https://vercel.com) and sign up/login.
3.  Click "Add New..." -> "Project".
4.  Import your GitHub repository `luteck-website`.
5.  Vercel will detect Next.js automatically. Click **Deploy**.
6.  Your site will be live at `https://luteck-website.vercel.app`.

### Customizing Your Domain on Vercel
You absolutely **CAN** change the link!

1.  **Change the `.vercel.app` subdomain**:
    - Go to your Project Settings -> Domains.
    - You can edit the default domain to something like `luteck-consulting.vercel.app` (if available).

2.  **Add a Custom Domain (Recommended for Business)**:
    - Buy a domain like `luteck.com` from Namecheap, GoDaddy, or through Vercel.
    - Go to Project Settings -> Domains in Vercel.
    - Type `luteck.com` and click Add.
    - Vercel will give you simple DNS records (A record or CNAME) to add to your domain registrar.
    - HTTPS/SSL is automatically provisioned for free.

## Automatic Deployments (CI/CD)
Yes! This is built-in by default when you connect Vercel to GitHub.

### How it works:
1.  **Push to `main` branch**:
    - Every time you run `git push origin main`, Vercel automatically detects the new commit.
    - It builds your site and deploys the update immediately to your production URL.
    - No manual `npm run build` or server restart needed.

2.  **Pull Requests (Preview Mode)**:
    - If you create a new branch/Pull Request (e.g., specific feature work), Vercel automatically creates a unique **Preview URL** for that branch.
    - You can test your changes live *before* merging them into the main site.
    - Once merged, the main site updates automatically.

## 2. Docker / Self-Hosted
If you want to host it on your own server (DigitalOcean, AWS, etc.):

1.  Build the Docker image:
    ```bash
    docker build -t luteck-website .
    ```
2.  Run the container:
    ```bash
    docker run -p 3000:3000 luteck-website
    ```

## 3. Netlify
1.  Push your code to GitHub.
2.  Go to [Netlify.com](https://netlify.com).
3.  "New site from Git".
4.  Select your repository.
5.  Set build command to `npm run build` and publish directory to `.next`.
6.  Click **Deploy**.
