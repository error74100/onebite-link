import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import LinkGrid from "@/components/LinkGrid";
import { links } from "@/lib/data";

export default function Home() {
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
