import s from "./post.module.css";

/** A side comment. Sits in the margin in the Margin notes style, and between paragraphs in the others. */
export function Note({ children }: { children: React.ReactNode }) {
  return <aside className={s.note}>{children}</aside>;
}
