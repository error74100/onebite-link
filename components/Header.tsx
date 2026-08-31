import Link from "next/link";

export default function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-black/8 px-6 dark:border-white/[.145]">
      <span className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
        한입 링크
      </span>
      <Link
        href="/new"
        className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
      >
        + Add Link
      </Link>
    </header>
  );
}
