import { Archivo, Rethink_Sans } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page as Move } from "@/components/site/move/move";
import { year } from "@/content/numbers";
import type { Version } from "@/content/unwrapped";
import { OpenPack } from "./pack/open";
import { Player } from "./player";
import s from "./version.module.css";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });
const live = process.env.VERCEL_ENV === "production";
const versions: { id: Version; name: string }[] = [{ id: "stories", name: "Stories" }, { id: "pack", name: "Card pack" }];

/** One version of Unwrapped. Everywhere but the live site, a small switch leads to the other one. */
export function Unwrapped({ version }: { version: Version }) {
  const className = `${sans.className} ${wide.variable}`;
  return (
    <Move>
      <div>
        {version === "pack"
          ? <OpenPack year={year} className={className} wide={wide.style.fontFamily} sans={sans.style.fontFamily} />
          : <div className="fixed inset-0"><Player className={className} /></div>}
        {!live && (
          <nav className={`${s.switch} ${sans.className}`} data-on={version} aria-label="Version, for testing">
            {versions.map((v) => <Link key={v.id} href={`/unwrapped/${v.id}`} replace aria-current={v.id === version ? "page" : undefined}>{v.name}</Link>)}
          </nav>
        )}
      </div>
    </Move>
  );
}

/** The address of one version, for testing. The live site only has /unwrapped. */
export function TestVersion({ version }: { version: Version }) {
  if (live) notFound();
  return <Unwrapped version={version} />;
}
