import { mark } from "@/lib/logo";

/** The pyramid, flat. It takes the color of the text around it. */
export function Logo({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={7} strokeLinejoin="round" aria-hidden><path d={mark} /></svg>;
}
