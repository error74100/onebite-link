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
      className="card-hover group flex flex-col gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-4"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--hover-bg)] text-xs font-semibold text-[var(--text-sub)]">
          {hostname.charAt(0).toUpperCase()}
        </span>
        <span className="truncate text-xs text-[var(--text-sub)]">
          {hostname}
        </span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="ml-auto h-3.5 w-3.5 shrink-0 text-[var(--text-sub)] opacity-0 transition-opacity group-hover:opacity-100"
        >
          <path
            d="M8 12 16 4M16 4h-4M16 4v4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="line-clamp-1 text-sm font-semibold text-[var(--text)]">
          {link.title}
        </h3>
        <p className="line-clamp-2 text-xs text-[var(--text-sub)]">
          {link.description}
        </p>
      </div>
    </a>
  );
}
