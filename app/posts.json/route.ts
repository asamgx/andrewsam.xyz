import { listPosts } from "@/components/blog/posts";

/** What the quick menu searches. */
export const GET = async () => Response.json(await listPosts());
