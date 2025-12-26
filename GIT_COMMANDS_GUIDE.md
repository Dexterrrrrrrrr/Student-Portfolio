# PowerShell Git Command Guide

## Prerequisites

Make sure Git is installed on your system. Check with:
```powershell
git --version
```

If Git is not found, add it to your PATH:
```powershell
$env:Path += ";C:\Program Files\Git\cmd"
```

---

## Step-by-Step Git Commands for Your Portfolio

### 1. Navigate to Your Project Directory

```powershell
cd "c:\Users\Admin\Desktop\student portfolio"
```

**Explanation**: `cd` = change directory. Replace the path with your actual project location.

---

### 2. Check Git Status

```powershell
git status
```

**What it shows**:
- Current branch (usually `main` or `master`)
- Modified files
- Untracked files
- Files ready to commit

**Example output**:
```
On branch master
Your branch is up to date with 'origin/master'.

nothing to commit, working tree clean
```

---

### 3. Create or Switch Branches

```powershell
# Create a new branch
git branch feature-name

# Switch to a branch
git checkout feature-name

# Create AND switch in one command
git checkout -b feature-name
```

**Example**:
```powershell
git checkout -b update-projects
```

---

### 4. Make Changes to Your Files

Edit your files in VS Code or any editor. After saving changes:

```powershell
# Check what changed
git status
```

---

### 5. Stage Changes (Add to Staging Area)

```powershell
# Add specific file
git add components/projects-section.tsx

# Add all changes
git add .

# Add all files of a specific type
git add *.tsx
```

**Explanation**: Staging prepares files for commit. `.` means all changed files.

---

### 6. Commit Changes (Save with Message)

```powershell
git commit -m "Your descriptive message"
```

**Example commits**:
```powershell
git commit -m "Update projects section with new details"
git commit -m "Fix certification links and styling"
git commit -m "Add new education timeline entries"
```

**Best practices for commit messages**:
- Use present tense: "Add feature" not "Added feature"
- Be descriptive but concise
- Start with capital letter

---

### 7. View Commit History

```powershell
# Simple one-line view
git log --oneline

# Detailed view
git log

# Last 5 commits
git log -5

# With author info
git log --oneline --author="Dexter"
```

**Example output**:
```
8bd4c97 Add deployment guide for GitHub and Vercel
7dcc5c8 Add comprehensive README documentation
ef87766 Initial commit with all portfolio code
```

---

### 8. Set Up Remote Repository (First Time Only)

```powershell
# Add remote connection to GitHub
git remote add origin https://github.com/Dexterrrrrrrrr/student-portfolio.git

# View remote connections
git remote -v
```

**Explanation**: `origin` is the default name for your main remote repository.

---

### 9. Rename Branch to Main (Optional)

```powershell
git branch -M main
```

**Why**: `main` is the modern standard (was `master` in older Git).

---

### 10. Push Changes to GitHub

```powershell
# First time pushing to a new branch
git push -u origin main

# Subsequent pushes
git push

# Push specific branch
git push origin feature-name
```

**Explanation**:
- `-u` = sets upstream (tracks branch on GitHub)
- `origin` = your GitHub repository
- `main` = your branch name

---

### 11. Pull Changes from GitHub

```powershell
# Get latest changes from remote
git pull

# Pull from specific branch
git pull origin main
```

---

### 12. Undo Changes

```powershell
# Undo changes to a file (before staging)
git checkout -- filename.tsx

# Unstage a file
git reset filename.tsx

# Undo last commit but keep changes
git reset --soft HEAD~1

# Undo last commit and discard changes
git reset --hard HEAD~1
```

**⚠️ Warning**: `--hard` is destructive. Use carefully!

---

### 13. Create a Tag (Version Release)

```powershell
# Create a tag
git tag -a v1.0.0 -m "Version 1.0.0 - Portfolio Launch"

# Push tags to GitHub
git push origin --tags
```

---

## Complete Workflow Example

Here's a typical workflow from start to finish:

```powershell
# 1. Add the Git path (if needed)
$env:Path += ";C:\Program Files\Git\cmd"

# 2. Navigate to project
cd "c:\Users\Admin\Desktop\student portfolio"

# 3. Check status
git status

# 4. Make changes in your editor (VS Code)
# ... edit files ...

# 5. Check what changed
git status

# 6. Stage all changes
git add .

# 7. Commit with message
git commit -m "Update projects and certifications"

# 8. View history
git log --oneline

# 9. Push to GitHub
git push

# All done! Check GitHub to see your changes live.
```

---

## Useful Git Aliases (Optional)

Create shortcuts for common commands. Add to PowerShell profile:

```powershell
# Open PowerShell Profile
notepad $PROFILE

# Add these aliases
Set-Alias -Name gs -Value "git status"
Set-Alias -Name ga -Value "git add"
Set-Alias -Name gc -Value "git commit"
Set-Alias -Name gp -Value "git push"
Set-Alias -Name gl -Value "git log --oneline"

# Save and restart PowerShell
```

Then you can use:
```powershell
gs              # instead of git status
ga .            # instead of git add .
gc -m "message" # instead of git commit -m "message"
gp              # instead of git push
gl              # instead of git log --oneline
```

---

## Common Issues & Solutions

### Issue 1: Git Command Not Found
```powershell
# Solution: Add Git to PATH
$env:Path += ";C:\Program Files\Git\cmd"

# Verify
git --version
```

### Issue 2: Permission Denied
```powershell
# Solution: Run PowerShell as Administrator
# Or configure SSH key for GitHub authentication
```

### Issue 3: Merge Conflicts
```powershell
# View conflicts
git status

# Edit conflicting files manually
# Then:
git add .
git commit -m "Resolve merge conflicts"
git push
```

### Issue 4: Wrong Branch
```powershell
# See all branches
git branch -a

# Switch to correct branch
git checkout main
```

### Issue 5: Need to Undo Last Commit
```powershell
# Keep changes but undo commit
git reset --soft HEAD~1

# Discard everything
git reset --hard HEAD~1
```

---

## Helpful Commands Reference

| Command | Purpose |
|---------|---------|
| `git status` | See current changes |
| `git add .` | Stage all changes |
| `git commit -m "msg"` | Save changes with message |
| `git push` | Upload to GitHub |
| `git pull` | Download from GitHub |
| `git log --oneline` | View commit history |
| `git branch` | List branches |
| `git checkout -b name` | Create and switch branch |
| `git merge branch-name` | Merge branch into current |
| `git reset --hard HEAD~1` | Undo last commit |

---

## For Your Portfolio Specifically

### To update and push changes:

```powershell
# 1. Add Git path
$env:Path += ";C:\Program Files\Git\cmd"

# 2. Go to portfolio
cd "c:\Users\Admin\Desktop\student portfolio"

# 3. Stage changes
git add .

# 4. Commit
git commit -m "Update [what you changed]"

# 5. Push to GitHub
git push

# Your changes are now on GitHub and Vercel will auto-deploy!
```

---

## Need Help?

- Check status anytime: `git status`
- View history: `git log --oneline`
- Get help: `git help [command]` (e.g., `git help add`)

---

**Remember**: Git takes some practice. Don't worry about making mistakes—Git is designed to help you recover from them!

Last Updated: December 2025
