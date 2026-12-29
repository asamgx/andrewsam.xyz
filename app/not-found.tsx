import Image from "next/image";
import Link from "next/link";
import { slugs } from "@/components/blog/slugs";
import { Frame } from "@/components/site/frame";
import { Lost } from "@/components/site/lost";
import s from "./not-found.module.css";

export default function NotFound() {
  return (
    <Frame>
      <div className={`${s.lost} tone-night`}>
        <h1>Nothing here.</h1>
        <p>The pigeon checked. <Lost blog={slugs().length > 0} /><Link href="/" transitionTypes={["back"]}>Go home</Link></p>
        <Image src="/images/pigeon.png" alt="" width={690} height={600} unoptimized loading="eager" />
      </div>
    </Frame>
  );
}
