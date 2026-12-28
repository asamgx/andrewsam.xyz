# Your content

Everything the site says is in this folder. Save a file while `npm run dev` runs and the page updates.

| To change | Edit |
|---|---|
| Name, email, links, homepage intro, "right now" | `me.ts` |
| Jobs, education, skills (homepage, resume and PDF) | `work.ts` |
| Projects, their pages, the pigeon's gossip | `projects.ts` |
| Unwrapped: which stories, and what they say | `unwrapped.ts` |
| Blog posts | `posts/`, one `.mdx` file each |
| Colors, light or dark | `../data/theme.ts` |

**What still needs you** is marked `TODO`. To list it all: `npm run todo`

`types.ts` explains every field. `numbers.ts` and `activity.json` come from GitHub, so leave those.

## Add a job

In `work.ts`, add a block at the top of the company's `jobs`, and give the previous job a `to` date:

```ts
{
  role: "Senior developer",
  from: "2025-06",
  points: ["What you did, in one line."],
  tools: "Python, AWS",
},
```

No `to` means it's your current job. For a new company, copy a whole company block.

## Add a project

In `projects.ts`:

```ts
{
  id: "newthing",
  name: "New Thing",
  line: "What it does, in one line",
  code: "https://github.com/asamgx/newthing",
  color: "coral",
},
```

It appears on the homepage and in the ⌘K menu. Add a `page` block, like Snitchy's, to give it its own page.

## Add a blog post

Create `posts/my-post.mdx`:

```mdx
export const post = {
  title: "My post",
  summary: "One line for the blog page.",
  style: "quiet",
  date: "3 January 2027",
};

Write here. <Note>This is a side comment.</Note>
```

`style` is `quiet`, `margins` or `loud`. Add `draft: true` to try all three on the page.
