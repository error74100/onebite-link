import LinkCard from "./LinkCard";
import type { LinkItem } from "@/lib/data";

type LinkGridProps = {
  links: LinkItem[];
  title: string;
};

export default function LinkGrid({ links, title }: LinkGridProps) {
  return (
    <section className="flex flex-1 flex-col overflow-y-auto px-6 pt-10 pb-10">
      <div className="mb-6 flex items-baseline gap-2">
        <h2 className="text-xl font-semibold text-[var(--text)]">{title}</h2>
        <span className="text-sm text-[var(--text-sub)]">{links.length}개</span>
      </div>
      {links.length === 0 ? (
        <div className="flex flex-1 items-center justify-center text-sm text-[var(--text-sub)]">
          등록된 링크가 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {links.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </div>
      )}
    </section>
  );
}
