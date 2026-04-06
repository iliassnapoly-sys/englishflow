# English Flow Deployment

## GitHub

Initialize Git locally, create a GitHub repository, then push this project to the `main` branch.

## Vercel

Import the GitHub repository into Vercel as a static site project.

Recommended settings:
- Framework Preset: `Other`
- Root Directory: `.`
- Build Command: empty
- Output Directory: empty

## Automatic Updates

After connecting Vercel to GitHub:
- every `git push` to `main` deploys the latest version online
- every new commit gets a fresh production deployment

## Local Workflow

Typical update flow:

```powershell
git add .
git commit -m "Update content"
git push origin main
```

After the push finishes, Vercel updates the live site automatically.
