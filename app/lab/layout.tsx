import type { Metadata } from "next";
import { Switcher } from "./switcher";

// Temporary design demos. Delete app/lab before launch.
export const metadata: Metadata = { title: "Design lab", robots: { index: false } };

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Switcher />
    </>
  );
}
