import { buttonVariants } from "@/components/ui/button";
import { site } from "@/data/site";

// Placeholder until the content and design are settled.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6">
      <h1 className="text-4xl font-semibold tracking-tight">{site.name}</h1>
      <p className="text-lg text-muted-foreground">{site.description}</p>
      <div className="flex gap-3">
        <a className={buttonVariants()} href={`mailto:${site.email}`}>
          Say hi
        </a>
        <a className={buttonVariants({ variant: "outline" })} href={site.github}>
          GitHub
        </a>
      </div>
    </main>
  );
}
