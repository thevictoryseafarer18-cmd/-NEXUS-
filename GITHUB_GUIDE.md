# Step-by-Step GitHub Upload Guide

Follow either **Method 1 (Command Line)** or **Method 2 (Web Drag-and-Drop)** to upload this project to GitHub.

---

## 🛠️ Method 1: Using Command Line (Git)

### Step 1: Create a New Repository on GitHub
1. Go to [https://github.com/new](https://github.com/new).
2. Enter a repository name, e.g., `market-intel-terminal` or `personal-market-terminal`.
3. Choose **Public** or **Private**.
4. **Leave "Add a README file" UNCHECKED** (we already have a complete README).
5. Click **Create repository**.
6. Copy your repository URL (e.g. `https://github.com/YOUR_USERNAME/market-intel-terminal.git`).

### Step 2: Push Your Code
Open PowerShell or Command Prompt inside this folder:
```powershell
cd "C:\Users\M Sai\.gemini\antigravity\scratch\market-intel-terminal"
```

Then run these commands (replace `YOUR_USERNAME` and `REPO_NAME` with your actual repo details):
```bash
git init
git add .
git commit -m "feat: initial commit of personal market intelligence terminal"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

---

## 🚀 Method 2: One-Click Windows Script

We have provided a batch script [`git-push.bat`](git-push.bat):
1. Double-click `git-push.bat`.
2. When prompted, paste your GitHub repository URL.
3. The script will automatically initialize git, add all files, commit, and push to main!

---

## 🌐 Method 3: GitHub Web Drag-and-Drop (No Terminal Needed)

1. Go to [https://github.com/new](https://github.com/new).
2. Name the repository `market-intel-terminal`.
3. Check the box **"Add a README file"**, then click **Create repository**.
4. On your new repository page, click **Add file** -> **Upload files**.
5. Drag and drop all the files from this directory (`index.html`, `nexus-terminal.html`, `README.md`, `LICENSE`, `server.py`, etc.) into the GitHub upload area.
6. Click **Commit changes**.

---

## 🌟 Enabling GitHub Pages (Instant Free Live Link!)

You can host this terminal online for free in 30 seconds using GitHub Pages:
1. In your GitHub repository, go to **Settings** -> **Pages** (in the left sidebar).
2. Under **Build and deployment** > **Branch**, select `main` branch and `/ (root)` folder.
3. Click **Save**.
4. Within 1 minute, GitHub will give you a live HTTPS link (e.g., `https://YOUR_USERNAME.github.io/market-intel-terminal/`) that anyone can open in their browser on desktop or mobile!
