"use client";

import { use } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import LinkGrid from "@/components/LinkGrid";
import { useFolders } from "@/lib/folders-context";
import { useLinks } from "@/lib/links-context";

export default function FolderPage({
  params,
}: {
  params: Promise<{ folderId: string }>;
}) {
  const { folderId } = use(params);
  const { folders } = useFolders();
  const { links } = useLinks();
  const folder = folders.find((item) => item.id === folderId);

  return (
    <div className="flex flex-1 flex-col bg-[var(--bg)]">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        {folder ? (
          <LinkGrid
            links={links.filter((link) => link.folderId === folderId)}
            title={folder.name}
          />
        ) : (
          <div className="flex flex-1 items-center justify-center text-sm text-[var(--text-sub)]">
            폴더를 찾을 수 없습니다.
          </div>
        )}
      </div>
    </div>
  );
}
