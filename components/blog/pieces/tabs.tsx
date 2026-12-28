import { Children, isValidElement } from "react";
import { TabsView } from "./tabs-view";

/** One panel at a time. Give one name for each block inside. */
export function Tabs({ names, children }: { names: string[]; children: React.ReactNode }) {
  const panels = Children.toArray(children).filter(isValidElement);
  if (panels.length !== names.length) throw new Error(`<Tabs> has ${names.length} names but ${panels.length} blocks inside.`);
  return <TabsView names={names} panels={panels} />;
}
