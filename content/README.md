# Your content

Everything the site says is in this folder. Save a file while `npm run dev` runs and the page updates.

| To change | Edit |
|---|---|
| Name, email, links, homepage intro, "right now" | `me.ts` |
| Jobs, education, skills (homepage, resume and PDF) | `work.ts` |
| Projects, their pages, the pigeon's gossip | `projects.ts` |
| Unwrapped: which stories, and what they say | `unwrapped.ts` |
| Unwrapped: the stories or the card pack | `version` in `unwrapped.ts` |
| Blog posts | `posts/`, one `.mdx` file each |
| Colors, light or dark | `../data/theme.ts` |

**What still needs you** is marked `TODO`. To list it all: `npm run todo`

`types.ts` explains every field. `years.json` and `activity.json` come from GitHub, so leave those: `npm run numbers` updates them, and so does a weekly job once the site is live. `years.json` keeps one entry per year for Unwrapped. A year closes at midnight in Cairo on New Year's Eve and then never changes. The words on the cards are in `unwrapped.ts`, under `cards`.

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

For Google and AI assistants, give a `page` an `about`: one plain sentence saying what it is. Your own title and description for search results are `headline` and `description` in `me.ts`.

## Add a blog post

Create `posts/my-post.mdx`:

```mdx
export const post = {
  title: "My post",
  summary: "One line for the blog page.",
  style: "quiet",
  date: "3 January 2027",
  tags: ["mac", "networks"],
};

Write here. <Note>This is a side comment.</Note>
```

`style` is `quiet`, `margins` or `loud`. Add `draft: true` to try all three on the page.

A post needs a `date` once it is no longer a draft. `tags` are optional: readers can filter by them, so reuse the same few words. The homepage, the search and the RSS feed (`/feed.xml`) update by themselves.

### What a post can hold

Open `/blog/everything-a-post-can-do` with `npm run dev` to see all of these, with the words that make them.

| Type | To get |
|---|---|
| `<Note>` | A side comment |
| `<Callout type="info">` | A colored box: `info`, `idea` or `warning`, with an optional `title` |
| ` ```ts title="file.ts" showLineNumbers {2} /word/ ` | Colored code, with a file name, line numbers, and a marked line and word |
| `<Tabs names={["npm", "bun"]}>` | One block at a time, one name for each |
| `<Chart title labels series />` | Bars, or a line with `type="line"`. Up to three series, plus `unit` and `caption` |
| `$$a^2$$` | Math |
| `<Picture src alt caption wide />` | A picture with a caption |
| `<Compare before after alt />` | Two pictures with a handle between them |
| `<Video id title />` | A YouTube video |
| `<Flow steps={[["Name", "What happens"]]} />` | Boxes joined by arrows |
| `<Steps>` with `<Step title>` inside | Numbered steps |
| `<Reveal question>` | A hidden answer |
| `<Project id="snitchy" />` | A card for one of your projects |
| `<Wide>` | Anything, wider than the text. In Margin notes, keep notes away from it |

For something made for one post, put it in `components/blog/demos` and import it at the top of the post, like `saying-no-ten-times-a-second.mdx` does.
