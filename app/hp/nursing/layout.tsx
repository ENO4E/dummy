import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "訪問看護HP デザイン案", template: "%s | 訪問看護HP デザイン案" },
};

export default function DesignsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
