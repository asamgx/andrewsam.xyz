import { Children, isValidElement } from "react";
import { projects } from "@/content/projects";
import { linkOf } from "@/lib/projects";
import s from "./pieces.module.css";

/** Lets anything inside grow wider than the text. */
export function Wide({ children }: { children: React.ReactNode }) {
  return <div className={s.wide}>{children}</div>;
}

/** A picture with a caption. `wide` makes it bigger than the text. */
export function Picture({ src, alt, caption, wide }: { src: string; alt: string; caption?: string; wide?: boolean }) {
  return (
    <figure className={`${s.picture} ${wide ? s.wide : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- the size of a post's picture is not known here */}
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Hides an answer until the reader asks for it. */
export function Reveal({ question, children }: { question: string; children: React.ReactNode }) {
  return <details className={s.reveal}><summary>{question}</summary><div>{children}</div></details>;
}

/** Numbered steps. Put one <Step> inside for each. */
export function Steps({ children }: { children: React.ReactNode }) {
  return <ol className={s.steps}>{Children.toArray(children).filter(isValidElement)}</ol>;
}
export function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return <li><strong>{title}</strong>{children}</li>;
}

/** Boxes joined by arrows. Each step is a name and a short explanation. */
export function Flow({ steps, caption }: { steps: [name: string, text: string][]; caption?: string }) {
  return (
    <figure className={s.flow}>
      <ol>{steps.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}</ol>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A card for one of the projects in content/projects.ts. */
export function Project({ id }: { id: string }) {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`<Project id="${id}" />: there is no such project. Use one of: ${projects.map((x) => x.id).join(", ")}`);
  return <a className={`${s.project} tone-${p.color}`} href={linkOf(p)}><strong>{p.name}</strong><span>{p.line}</span></a>;
}
