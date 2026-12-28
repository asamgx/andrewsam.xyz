import { buttonVariants } from "@/components/ui/button";
import { me } from "@/content/me";

// Placeholder until the content and design are settled.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6">
      <h1 className="text-4xl font-semibold tracking-tight">{me.name}</h1>
      <p className="text-lg text-muted-foreground">{me.description}</p>
      <div className="flex gap-3">
        <a className={buttonVariants()} href={`mailto:${me.email}`}>
          Say hi
        </a>
        <a className={buttonVariants({ variant: "outline" })} href={me.github}>
          GitHub
        </a>
      </div>
    </main>
  );
}
