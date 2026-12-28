"use client";

import { Tabs } from "@base-ui/react/tabs";
import s from "./pieces.module.css";

export function TabsView({ names, panels }: { names: string[]; panels: React.ReactNode[] }) {
  return (
    <Tabs.Root defaultValue={names[0]} className={s.tabs}>
      <Tabs.List>{names.map((n) => <Tabs.Tab key={n} value={n}>{n}</Tabs.Tab>)}</Tabs.List>
      {names.map((n, i) => <Tabs.Panel key={n} value={n}>{panels[i]}</Tabs.Panel>)}
    </Tabs.Root>
  );
}
