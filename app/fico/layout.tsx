import type { Metadata } from "next";
import { FicoFrame } from "@/components/fico/FicoFrame";

export const metadata: Metadata = { title: "SAP FICO lab" };

export default function FicoLayout({ children }: LayoutProps<"/fico">) {
  return <FicoFrame>{children}</FicoFrame>;
}