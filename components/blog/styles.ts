/** The three looks a post can have. A post picks one with `style` at the top of its file. */
export const styles = { quiet: "Quiet", margins: "Margin notes", loud: "Loud" } as const;

export type PostStyle = keyof typeof styles;

export type Post = {
  title: string;
  summary: string;
  style: PostStyle;
  /** Shown as written, like "3 January 2027". */
  date?: string;
  /** Picture for the Loud opening, from /public. */
  cover?: string;
  draft?: boolean;
};
