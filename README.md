# Adnan Wahab’s Astro blog

[Read the blog](https://adnanwahab.github.io/astro-blog/) · [RSS](https://adnanwahab.github.io/astro-blog/rss.xml)

Six illustrated essays and three small interactive experiments. The homepage uses CSS perspective, depth layers and a rotating gallery of article links. Try the arrow keys or swipe in the gallery. The search shortcut is ⌘ K, Ctrl K or /.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro with the path `/astro-blog/`. For production checks, run `npm run build && npm test` and then `npm run preview`.

## Add an essay

Create a Markdown file in `src/posts/`. Its filename becomes the URL slug. Use this frontmatter and write the article below it.

```yaml
---
title: "A title"
description: "One short sentence for the archive."
category: "Graphics"
date: "2026-12-28"
cover: "observatory"
---
```

Put a corresponding WebP file in `public/art/`. You can leave out the cover for the default observatory artwork. An optional `source` field links to a related project. The first three interactive articles use a single `<!-- study -->` marker with a matching entry in `src/components/Study.astro`.

All source files in this repository are public. Keep unpublished writing outside the repository. The static site reads only committed local articles, uses local fonts, and requires no secrets, account, external data feed or database. The original site and its archive remain at [adnanwahab.com](https://www.adnanwahab.com/).

## Publish

Push to main. The Pages workflow installs the locked dependencies, builds the static files, checks internal links and interactive pages, then publishes the dist directory. GitHub Pages uses GitHub Actions as the source. To host at another base path, update the site and base fields in the Astro configuration and the base in the link tests.

The essays and pixel illustrations were created with AI assistance for this edition.
