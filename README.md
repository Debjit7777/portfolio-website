# Debjit Samanta — Personal Portfolio

Personal portfolio website for **Debjit Samanta**, an aspiring Software Developer and Frontend Web Developer based in Kolkata, India.

## Updating Links & Content

All profile details, skills, experience, education, certifications, and project links are centralized in:

- `src/data/portfolioData.ts`

To connect live deployments or repositories for the four projects, replace `null` in `liveDemoUrl` or `githubUrl` inside `PROJECTS`:

```ts
liveDemoUrl: 'https://your-demo-url.com',
githubUrl: 'https://github.com/Debjit7777/your-repo',
```

To add a LinkedIn button in the hero section, set `linkedinUrl` in `PORTFOLIO_PROFILE`.

## Deploying to Vercel

This project includes a pre-configured `vercel.json` for Vite static deployment.

### Option 1: GitHub Integration (Recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Vercel will automatically detect **Vite** (`vercel.json` sets Build Command to `npm run build` and Output Directory to `dist`).
4. Click **Deploy** (no environment variables are required).

### Option 2: Vercel CLI
```bash
npm install
npx vercel --prod
```

## Running Locally in VS Code

1. Open the project folder in **VS Code**.
2. Open the integrated terminal (`Ctrl + \`` or `Terminal -> New Terminal`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (for example `http://localhost:3000`).

### Using VS Code Live Server Extension

```bash
npm run build
```

Then right-click `dist/index.html` in VS Code and select **Open with Live Server**.
