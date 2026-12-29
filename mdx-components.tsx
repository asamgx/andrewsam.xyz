import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { Note } from "@/components/blog/note";
import { Flow, Picture, Project, Reveal, Step, Steps, Wide } from "@/components/blog/pieces/blocks";
import { Callout } from "@/components/blog/pieces/callout";
import { Chart } from "@/components/blog/pieces/chart";
import { Code } from "@/components/blog/pieces/code";
import { Compare } from "@/components/blog/pieces/compare";
import { Tabs } from "@/components/blog/pieces/tabs";
import { Video } from "@/components/blog/pieces/video";
import { Suspects } from "@/components/blog/suspects";

/** Boxes in a to-do list, named so screen readers can say what they are. */
const Tick = (props: ComponentProps<"input">) => <input {...props} aria-label={props.checked ? "Done" : "Not done"} />;

// Components available in every MDX file without importing them.
const components: MDXComponents = { Callout, Chart, Compare, Flow, Note, Picture, Project, Reveal, Step, Steps, Suspects, Tabs, Video, Wide, input: Tick, pre: Code };

export function useMDXComponents(): MDXComponents {
  return components;
}
