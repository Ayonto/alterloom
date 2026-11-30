# AlterLoom

AlterLoom is Ayonto’s open-source project catalog. Eleventy builds a static homepage and a permanent page for each app. All icons, screenshots, styles, fonts, and artwork live in this repository. Browsing the site requires no client-side JavaScript.

## Run locally

From the repository root, use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. Editing Markdown or replacing an image updates the preview. Run `npm run build` to generate the production site in `dist/`.

## Update an existing project

Edit `src/projects/<project-folder>/index.md`. The fields between the two `---` lines control the card, links, and gallery. The Markdown underneath appears on the detail page. To edit the homepage slogan and introduction, edit `src/index.md`.

For a new release, paste the direct release asset URL into `download`. On GitHub, open the release, expand **Assets**, and copy the link for the actual ZIP or executable. Set `github` to the project repository. NexMirror currently uses a source archive and labels its button accordingly.

## Add a project

1. Create a folder such as `src/projects/my-tool/`. Its name becomes the public URL, `/projects/my-tool/`. Use lowercase letters, numbers, and hyphens to keep the URL easy to share.
2. Put the app icon and screenshots in that folder. Nested folders such as `images/` work too. Use relative paths with forward slashes and match the exact filename case. Supported image extensions are `.webp`, `.png`, `.jpg`, `.jpeg`, `.avif`, `.gif`, and `.svg`.
3. Add `index.md` using this example. Replace the example URLs, filenames, and text before building.

```markdown
---
title: My Tool
category: Desktop utility
description: A short sentence about what someone can do with the app.
order: 5
icon: icon.png
github: https://github.com/OWNER/REPOSITORY
download: https://github.com/OWNER/REPOSITORY/releases/download/v1.0.0/my-tool.zip
downloadLabel: Download for Windows
screenshots:
  - file: images/workspace.webp
    caption: The main workspace with a document open.
---
## Getting started

Describe how to use the tool and anything someone needs for their first run.
```

The card and detail page are discovered automatically. Lower `order` values appear first. Omit `order` to list the project after explicitly ordered entries. Add screenshots in reading order. The first also appears in the homepage gallery. Omit `screenshots` until you have one. The button defaults to **Download** when `downloadLabel` is omitted.

4. Run `npm run build`, open the preview, and check the project's card, both links, and screenshots. The build reports missing images and malformed link fields with the offending Markdown filename.
5. Commit the project folder, including its images, and push to your production branch.

## Connect GitHub to Vercel once

1. Create an empty GitHub repository for the website. From this folder, use the following commands for the first push. Replace the example URL with your own repository URL. If you already configured a remote, use its name and skip the `remote add` command.

```sh
git init -b main
git add .
git commit -m "Launch AlterLoom project catalog"
git remote add origin https://github.com/OWNER/AlterLoom.git
git push -u origin main
```

2. In Vercel, choose **Add New → Project**, connect GitHub, and import the site repository. Keep the root directory at the repository root. The included `vercel.json` sets the build command to `npm run build` and the output directory to `dist`. No environment variables are required.
3. Select **Deploy**. Confirm that `main` is the production branch. Subsequent pushes to that branch rebuild the live site, and pull requests can produce preview deployments. Generated output and dependencies are ignored by Git. [Vercel’s GitHub deployment guide](https://vercel.com/docs/git/vercel-for-github)

For example, after adding a project:

```sh
git add src/projects/my-tool
git commit -m "Add My Tool to the catalog"
git push
```
