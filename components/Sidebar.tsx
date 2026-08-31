"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import FolderListItem from "./FolderListItem";
import { useFolders } from "@/lib/folders-context";

export default function Sidebar() {
  const pathname = usePathname();
  const { folders } = useFolders();
  const isAllActive = pathname === "/";

  return (
    <aside className="w-56 shrink-0 border-r border-[var(--border)] p-4">
      <Link
        href="/"
        className={`nav-link flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium ${
          isAllActive ? "active" : "text-[var(--text)]"
        }`}
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-4 w-4 shrink-0"
        >
          <rect x="3" y="3" width="6" height="6" rx="1" />
          <rect x="11" y="3" width="6" height="6" rx="1" />
          <rect x="3" y="11" width="6" height="6" rx="1" />
          <rect x="11" y="11" width="6" height="6" rx="1" />
        </svg>
        All
      </Link>
      <p className="mt-6 px-3 text-xs font-medium tracking-wide text-[var(--text-sub)]">
        폴더
      </p>
      <ul className="mt-2 flex flex-col gap-1">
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
