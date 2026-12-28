import s from "./pieces.module.css";

const titles = { info: "Good to know", idea: "Try this", warning: "Careful" };

/** A box that stands out. `type` is info, idea or warning. */
export function Callout({ type = "info", title, children }: { type?: keyof typeof titles; title?: string; children: React.ReactNode }) {
  return <div className={s.callout} data-type={type}><strong>{title ?? titles[type]}</strong>{children}</div>;
}
