// Create a new blog post:  npm run new-post "My post title"
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

let title = process.argv.slice(2).join(' ').trim();
if (!title) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  title = (await rl.question('Post title: ')).trim();
  rl.close();
}
if (!title) { console.error('A title is required.'); process.exit(1); }

const slug = title.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Pacific/Auckland' }); // YYYY-MM-DD
const dir = 'src/content/blog';
const file = `${dir}/${slug}.md`;
mkdirSync(dir, { recursive: true });
if (existsSync(file)) { console.error(`Already exists: ${file}`); process.exit(1); }

writeFileSync(file, `---
title: "${title.replace(/"/g, '\\"')}"
description: "One or two sentences shown on the blog list and in Google results."
date: ${today}
author: AI Clinic Team
tags: ["Productivity"]
# image: /images/blog/${slug}.jpg
# imageAlt: Describe the image
draft: true
---

Write your intro here.

## First heading

Your content. **Bold**, *italic*, [links](/contact/), and lists:

- Point one
- Point two
`);
console.log(`\nCreated ${file}\nEdit it, then change "draft: true" to "draft: false" to publish.\n`);
