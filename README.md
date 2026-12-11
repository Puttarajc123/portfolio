# Puttaraj Choudari — Portfolio

Static portfolio site built with HTML, CSS, and JavaScript.

## Publish with GitHub Pages

1. On GitHub, create a **public** repository named `portfolio` under `Puttarajc123` (or use an existing repository you control).
2. In this folder, connect the repository and push the `main` branch:

   ```powershell
   git remote add origin https://github.com/Puttarajc123/portfolio.git
   git branch -M main
   git add .
   git commit -m "Prepare portfolio for GitHub Pages"
   git push -u origin main
   ```

3. In the repository on GitHub, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
4. Wait for the **Deploy portfolio to GitHub Pages** workflow to complete. The project site URL will be:

   https://puttarajc123.github.io/portfolio/

The workflow in `.github/workflows/pages.yml` deploys the static site on each push to `main`.
