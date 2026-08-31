import LinkCard from "./LinkCard";
import type { LinkItem } from "@/lib/data";

type LinkGridProps = {
  links: LinkItem[];
};

export default function LinkGrid({ links }: LinkGridProps) {
  if (links.length === 0) {
    return (
      <section className="flex flex-1 items-center justify-center p-6 text-sm text-zinc-500 dark:text-zinc-400">
        등록된 링크가 없습니다.
      </section>
    );
  }

  return (
    <section className="flex-1 overflow-y-auto p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {links.map((link) => (
          <LinkCard key={link.id} link={link} />
        ))}
      </div>
    </section>
  );
}
