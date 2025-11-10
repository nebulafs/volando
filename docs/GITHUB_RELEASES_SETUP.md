# GitHub Releases Setup

This document explains how to set up automated GitHub Releases for your Electron application using GitHub Actions.

## 1. Create a GitHub Personal Access Token

To publish releases, you'll need a GitHub Personal Access Token (PAT) with the following permissions:
- `repo` - to create releases and upload assets

### Steps to create a PAT:
1. Go to GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)
2. Click "Generate new token"
3. Select the `repo` scope
4. Save the token in a secure place

## 2. Configure Environment Variables

If you're using GitHub Actions for publishing, you'll need to add your token as a secret:

1. In your GitHub repository, go to Settings > Secrets and variables > Actions
2. Add a new secret called `GITHUB_TOKEN` with your PAT value

## 3. GitHub Actions Workflow

Create a workflow file to automatically package and publish your app on new tags:

### `.github/workflows/release.yml`

```yaml
name: Release

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ${{ matrix.os }}

    strategy:
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]

    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build and publish (Linux)
        if: matrix.os == 'ubuntu-latest'
        run: npm run publish
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Build and publish (Windows)
        if: matrix.os == 'windows-latest'
        run: npm run publish
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Build and publish (macOS)
        if: matrix.os == 'macos-latest'
        run: npm run publish
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## 4. Update package.json Scripts

Add or update your package.json to include a publish script:

```json
{
  "scripts": {
    "publish": "electron-forge publish"
  }
}
```

## 5. Create Release Tags

To trigger a new release, create a git tag:

```bash
git tag v1.0.0
git push origin v1.0.0
```

## 6. Manual Publishing

If you prefer to publish manually, you can run:

```bash
npm run publish
```

This will build your app for the current platform and publish it to GitHub Releases.

## 7. Automated Release Notes

GitHub can automatically generate release notes based on commits between tags:

- Your forge config already includes `generateReleaseNotes: true`
- This leverages GitHub's own release notes generation
- It will automatically include PRs, commits, and other changes between releases

For better release notes, consider using conventional commits format in your commit messages:

- `feat: Added new feature X`
- `fix: Fixed bug in Y`
- `docs: Updated documentation for Z`
- `refactor: Refactored component A`
- `perf: Improved performance of B`
- `chore: Updated dependencies`

GitHub will group these into appropriate sections in the release notes.

## 8. Notes

- The first time you run this, you might need to install additional dependencies depending on your target platforms
- For macOS publishing, you'll need to setup code signing certificates in your CI environment
- For Windows, you might want to add the `@electron-forge/maker-appx` maker for Microsoft Store distribution

Remember to replace `your-github-username` and `your-repo-name` in the `forge.config.ts` file with your actual GitHub username and repository name.