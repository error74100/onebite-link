import Link from "next/link";
import type { Folder } from "@/lib/data";

type FolderListItemProps = {
  folder: Folder;
  isActive: boolean;
};

export default function FolderListItem({ folder, isActive }: FolderListItemProps) {
  return (
    <li>
      <Link
        href={`/folder/${folder.id}`}
        className={`nav-link flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm ${
          isActive ? "active" : "text-[var(--text)]"
        }`}
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-4 w-4 shrink-0"
        >
          <path
            d="M3 6a1 1 0 0 1 1-1h3.5l1.5 1.5H16a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6Z"
            strokeLinejoin="round"
          />
        </svg>
        <span className="flex-1 truncate">{folder.name}</span>
        <span
          className={`text-xs ${isActive ? "text-white/80" : "text-[var(--text-sub)]"}`}
        >
          {folder.linkCount}
        </span>
      </Link>
    </li>
  );
}
