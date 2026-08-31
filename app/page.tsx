"use client";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import LinkGrid from "@/components/LinkGrid";
import { useLinks } from "@/lib/links-context";

export default function Home() {
  const { links } = useLinks();

  return (
    <div className="flex flex-1 flex-col bg-[var(--bg)]">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <LinkGrid links={links} title="전체 링크" />
      </div>
    </div>
  );
}
