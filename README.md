# WTL Thoughts

![WTL Thoughts Logo](public/static/images/logo.png)

Source for [www.weslakins.com](https://www.weslakins.com), the personal portfolio and blog of attorney Weslen T. Lakins. Read the [blog](https://www.weslakins.com/blog) or subscribe through the [RSS feed](https://www.weslakins.com/feed.xml).

This site is my creative and professional outlet where I share detailed insights on law, technology, data security, and my various projects.

## Tech stack

- [Next.js](https://nextjs.org) 14 (App Router), [React](https://react.dev) 18, and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 3, with light and dark themes
- [Contentlayer2](https://github.com/timlrx/contentlayer2) for MDX content, along with [Pliny](https://github.com/timlrx/pliny) for blog utilities, search, and integrations
- [Giscus](https://giscus.app) for comments, [Buttondown](https://buttondown.com) for the newsletter, and [Umami](https://umami.is) for analytics
- [Vercel](https://vercel.com) for hosting

## Local development

Use Node.js 26.x, as pinned in [`package.json`](package.json), and npm. Dependencies are locked in [`package-lock.json`](package-lock.json).

```bash
git clone https://github.com/WeslenLakins/personal-portfolio-blog.git
cd personal-portfolio-blog
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. To configure the comments, newsletter, and analytics integrations, set the variables listed under [Environment variables](#environment-variables) in a `.env.local` file.

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the development server                      |
| `npm start`       | Also starts the development server (`next dev`)   |
| `npm run build`   | Build the site and generate the RSS feeds         |
| `npm run serve`   | Serve an existing production build (`next start`) |
| `npm run lint`    | Run ESLint and automatically fix issues           |
| `npm run analyze` | Build the site with bundle analysis enabled       |

The `prepare` script installs the [Husky](https://typicode.github.io/husky/) Git hooks. Before each commit, the hook lints and formats staged files with ESLint and Prettier.

## Writing a post

Add an MDX file at `data/blog/<slug>.mdx`. The path determines the URL: `data/blog/my-post.mdx` is published at `/blog/my-post`, and files in subdirectories keep those directories in their URLs. The content configuration processes `.mdx` files only.

```markdown
---
title: 'My Post Title'
date: '2026-10-31'
tags: ['law', 'technology']
draft: true
summary: 'A short description of the post.'
---

Write the post here.
```

### Frontmatter

The fields below are defined in [`contentlayer.config.ts`](contentlayer.config.ts). Only `title` and `date` are required.

| Field          | Description                                                                                                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`        | Post title (required)                                                                                                                                                      |
| `date`         | Publication date (required), for example `'2026-10-31'`                                                                                                                    |
| `tags`         | List of tags, for example `['law', 'technology']`; defaults to an empty list                                                                                               |
| `lastmod`      | Date of the last update; used as the modified date in structured data                                                                                                      |
| `draft`        | Set to `true` to hide the post from production pages and the main RSS feed; drafts are visible in local development. Set to `false` to publish                             |
| `summary`      | Short description used in post listings, social metadata, and RSS                                                                                                          |
| `images`       | Image or list of images for social sharing; `PostBanner` also uses the first image as a banner. Files in `public/static/images/` are referenced as `/static/images/<file>` |
| `authors`      | List of author filenames without the extension, matching files in `data/authors/`; defaults to `['default']`                                                               |
| `layout`       | `PostLayout` (default), `PostSimple`, or `PostBanner`, from the [`layouts/`](layouts/) directory                                                                           |
| `bibliography` | Citation file in the `data/` directory, such as `references-data.bib`                                                                                                      |
| `canonicalUrl` | Declared in the content schema; currently not applied to generated page metadata                                                                                           |

## Repository structure

| Path                                               | Contents                                                                                |
| -------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [`app/`](app/)                                     | Next.js routes and pages                                                                |
| [`components/`](components/)                       | Reusable React components                                                               |
| [`layouts/`](layouts/)                             | Post, listing, and author layouts                                                       |
| [`css/`](css/)                                     | Global styles and syntax highlighting                                                   |
| [`data/siteMetadata.js`](data/siteMetadata.js)     | Site-wide settings and integration configuration                                        |
| [`data/blog/`](data/blog/)                         | Blog posts                                                                              |
| [`data/authors/`](data/authors/)                   | Author profiles; [`default.mdx`](data/authors/default.mdx) also provides the About page |
| [`data/projectsData.ts`](data/projectsData.ts)     | Projects shown on the Projects page                                                     |
| [`data/headerNavLinks.ts`](data/headerNavLinks.ts) | Navigation links                                                                        |
| [`public/`](public/)                               | Static assets such as images and favicons                                               |
| [`scripts/`](scripts/)                             | Post-build and RSS generation scripts                                                   |
| [`faq/`](faq/)                                     | Notes on adding custom MDX components and customizing search                            |
| [`next.config.js`](next.config.js)                 | Next.js settings, including security headers                                            |
| [`tailwind.config.js`](tailwind.config.js)         | Tailwind CSS configuration                                                              |

## Deployment

The site is deployed on [Vercel](https://vercel.com) at [www.weslakins.com](https://www.weslakins.com). Pull requests get preview deployments, and changes merged into `main` are deployed to production. Vercel uses Node.js 26.x as specified in `package.json`.

### Environment variables

Configure these in `.env.local` for local development and in the Vercel project settings for deployments. An example file is available in [`.env.example`](.env.example).

| Variable                                                                                                                       | Purpose                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_GISCUS_REPO`, `NEXT_PUBLIC_GISCUS_REPOSITORY_ID`, `NEXT_PUBLIC_GISCUS_CATEGORY`, `NEXT_PUBLIC_GISCUS_CATEGORY_ID` | [Giscus](https://giscus.app) repository and discussion category for comments |
| `BUTTONDOWN_API_KEY`                                                                                                           | Buttondown newsletter                                                        |
| `NEXT_UMAMI_ID`                                                                                                                | Umami analytics website ID                                                   |

## Contributing

Contributions, bug reports, and feature requests are welcome. Fork the [repository](https://github.com/WeslenLakins/personal-portfolio-blog), create a branch, commit your changes, and open a pull request against `main` describing what you changed.

## About

I'm Weslen T. Lakins, a legal professional with a passion for technology and data security. Read more [about me](https://www.weslakins.com/about), or find me on [GitHub](https://github.com/WeslenLakins) and [X](https://x.com/WeslenLakins).

## Credits and license

This site is based on [Tailwind Nextjs Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) by Timothy Lin. The source code is available under the [MIT License](LICENSE), copyright (c) 2021 Timothy Lin and copyright (c) 2024-2026 Weslen Lakins.

The MIT License covers the source code only. The blog posts, articles and other written content (including the files in `data/blog` and `data/authors`) and images of Weslen Lakins are © Weslen Lakins, all rights reserved. They are not licensed under the MIT License.
