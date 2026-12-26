"use client";

import { useState } from "react";
import { intro, logoPath, projects } from "../content";
import s from "./ask.module.css";

const suggestions = ["What have you built?", "Who are you?", "Show me something for photos", "How do I reach you?"];

type Answer = { text: string; items?: readonly (typeof projects)[number][]; links?: [string, string][] };

function answer(question: string): Answer {
  const q = question.toLowerCase();
  const named = projects.filter((p) => q.includes(p.name.toLowerCase()) || q.includes(p.id));
  if (named.length) return { text: named[0].text, items: named };
  if (/photo|fuji|camera|film look/.test(q)) return { text: "Try Simroll.", items: [projects[0]] };
  if (/watch|movie|film/.test(q)) return { text: "I made a tool for exactly that.", items: [projects[2]] };
  if (/built|build|project|work|made|tool/.test(q)) return { text: "Mostly tools I wanted for myself, plus some work I'm proud of.", items: projects };
  if (/who|about|andrew|you do/.test(q)) return { text: intro };
  if (/resume|cv|experience|job/.test(q)) return { text: "My resume is one page, on the web or as a PDF.", links: [["Read resume", "#"], ["Download PDF", "#"]] };
  if (/reach|contact|email|hi|hello|hire/.test(q)) return { text: "Email is best. I read everything.", links: [["Email me", "#"], ["GitHub", "https://github.com/asamgx"]] };
  return { text: "I don't have an answer for that. Try a project name, “resume” or “contact”." };
}

export function Ask({ className }: { className: string }) {
  const [value, setValue] = useState("");
  const [asked, setAsked] = useState<string | null>(null);
  const result = asked ? answer(asked) : null;

  return (
    <main className={`${s.page} ${className}`} data-asked={!!asked}>
      <header className={s.header}>
        <button onClick={() => { setAsked(null); setValue(""); }} aria-label="Start over">
          <svg viewBox="12 14 104 98" aria-hidden><path d={logoPath} fill="currentColor" /></svg>
          Andrew Sameh
        </button>
      </header>

      <div className={s.center}>
        <form onSubmit={(e) => { e.preventDefault(); if (value.trim()) setAsked(value.trim()); }}>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Ask about my work"
            aria-label="Ask about my work"
            autoComplete="off"
          />
        </form>
        <div className={s.suggestions}>
          {suggestions.map((q) => (
            <button key={q} aria-pressed={asked === q} onClick={() => { setValue(q); setAsked(q); }}>{q}</button>
          ))}
        </div>
        <div aria-live="polite">
          {result && (
            <div className={s.answer} key={asked}>
              <p>{result.text}</p>
              {result.items && (
                <ul>
                  {result.items.map((p) => (
                    <li key={p.id}>
                      <h2>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h2>
                      <span>{p.text}</span>
                    </li>
                  ))}
                </ul>
              )}
              {result.links && (
                <div className={s.links}>
                  {result.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
