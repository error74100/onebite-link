"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import FolderListItem from "./FolderListItem";
import { folders } from "@/lib/data";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-black/8 p-4 dark:border-white/[.145]">
      <Link
        href="/"
        className={`flex w-full items-center rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
          pathname === "/"
            ? "bg-foreground text-background"
            : "text-zinc-700 hover:bg-black/4 dark:text-zinc-300 dark:hover:bg-[#1a1a1a]"
        }`}
      >
        All
      </Link>
      <ul className="mt-4 flex flex-col gap-1">
        {folders.map((folder) => (
          <FolderListItem
            key={folder.id}
            folder={folder}
            isActive={pathname === `/folder/${folder.id}`}
          />
        ))}
      </ul>
    </aside>
  );
}
