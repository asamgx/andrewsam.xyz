import s from "./moves.module.css";

/** Big words, one element per letter so that each can move. Screen readers get the plain text. */
export function Big({ children: text }: { children: string }) {
  const words = text.split(" ");
  const count = text.replaceAll(" ", "").length;
  let i = 0;
  return (
    <span key={text} className={s.big} style={{ "--n": count } as React.CSSProperties}>
      <span className={s.plain}>{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            <span className={s.word}>{[...word].map((letter, l) => <span key={l} className={s.letter} style={{ "--i": i++ } as React.CSSProperties}>{letter}</span>)}</span>
            {w < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </span>
  );
}
