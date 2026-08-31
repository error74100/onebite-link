import type { LinkItem } from "@/lib/data";

type LinkCardProps = {
  link: LinkItem;
};

export default function LinkCard({ link }: LinkCardProps) {
  const hostname = new URL(link.url).hostname;

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col overflow-hidden rounded-xl border border-black/8 transition-colors hover:border-black/20 dark:border-white/[.145] dark:hover:border-white/30"
    >
      <div className="flex h-28 items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 text-sm text-zinc-500 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-400">
        {hostname}
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h3 className="line-clamp-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {link.title}
        </h3>
        <p className="line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
          {link.description}
        </p>
      </div>
    </a>
  );
}
