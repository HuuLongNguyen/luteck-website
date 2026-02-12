# Deploying Luteck Website

You have several options to deploy your Next.js application.

## 1. Vercel (Recommended)
This is the easiest way as Vercel created Next.js.

1.  Push your code to a GitHub repository.
2.  Go to [Vercel.com](https://vercel.com) and sign up/login.
3.  Click "Add New..." -> "Project".
4.  Import your GitHub repository `luteck-website`.
5.  Vercel will detect Next.js automatically. Click **Deploy**.
6.  Your site will be live at `https://luteck-website.vercel.app` (or similar).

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
