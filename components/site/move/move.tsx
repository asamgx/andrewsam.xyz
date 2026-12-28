import { ViewTransition } from "react";
import "./move.css";

/** Wrap a whole page in this. Pages slide past each other, see move.css. Links with the "back" type go the other way. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ back: "page-in page-back", default: "page-in" }}
      exit={{ back: "page-out page-back", default: "page-out" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
