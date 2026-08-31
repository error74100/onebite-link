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
        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
          isActive
            ? "bg-foreground text-background"
            : "text-zinc-700 hover:bg-black/4 dark:text-zinc-300 dark:hover:bg-[#1a1a1a]"
        }`}
      >
        <span>{folder.name}</span>
        <span className="text-xs opacity-60">{folder.linkCount}</span>
      </Link>
    </li>
  );
}
