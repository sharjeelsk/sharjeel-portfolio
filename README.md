# Personal Portfolio Website

My personal portfolio website built with React to showcase my skills, experience, and work as a Senior Full Stack AI Engineer.

Live: https://www.sharjeelshaikh.dev/

---

## Tech Stack

- Astro
- React.js
- JavaScript (ES6+)
- SCSS modules

---

## Features

- Modern responsive UI
- Smooth animations and transitions
- Skills & experience sections
- Performance optimized
- Mobile-first design
- SEO friendly

---

## Updating Content

Skills, experience and projects live in `src/data/`. The downloadable resume is `public/Sharjeel_Shaikh_Resume.pdf`; keep phone numbers and client names out of it.

### Write a post

1. Add a Markdown file to `src/content/posts/`. Its file name becomes the link, for example `my-post.md` is `/writing/my-post/`.
2. Start it with this block, then write below it:

   ```md
   ---
   title: My post
   description: One or two sentences, used in the list and in link previews.
   date: 2027-01-15
   topics: [AI agents]
   draft: true
   ---
   ```

3. Run `npm run dev` to read it locally. Drafts also show on Vercel preview deployments, but never on the live site.
4. Set `draft: false` and merge to `main` to publish.

The Writing link appears in the menu once a post is published.

### Add a resource

Add an entry to `src/content/resources.json`. Entries with the same `group` appear together.
