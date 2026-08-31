"use client";

import { useState } from "react";
import type { LinkItem } from "@/lib/data";
import { useFolders } from "@/lib/folders-context";
import { useLinks } from "@/lib/links-context";
import Modal from "./Modal";

type LinkCardProps = {
  link: LinkItem;
};

export default function LinkCard({ link }: LinkCardProps) {
  const hostname = new URL(link.url).hostname;
  const { folders } = useFolders();
  const { updateLink } = useLinks();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editFolderId, setEditFolderId] = useState(link.folderId);
  const [editTitle, setEditTitle] = useState(link.title);
  const [editDescription, setEditDescription] = useState(link.description);

  const isEditValid = editTitle.trim() !== "";

  function openEdit() {
    setEditFolderId(link.folderId);
    setEditTitle(link.title);
    setEditDescription(link.description);
    setIsEditOpen(true);
  }

  function handleEditSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isEditValid) return;

    updateLink(link.id, {
      folderId: editFolderId,
      title: editTitle.trim(),
      description: editDescription.trim(),
    });
    setIsEditOpen(false);
  }

  return (
    <div className="group relative">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-hover flex flex-col gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-4"
      >
        {link.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={link.thumbnail}
            alt=""
            referrerPolicy="no-referrer"
            className="aspect-video w-full rounded-md border border-[var(--border)] object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
        <div className="flex items-center gap-2 pr-16">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--hover-bg)] text-xs font-semibold text-[var(--text-sub)]">
            {hostname.charAt(0).toUpperCase()}
          </span>
          <span className="truncate text-xs text-[var(--text-sub)]">
            {hostname}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="line-clamp-1 pr-16 text-sm font-semibold text-[var(--text)]">
            {link.title}
          </h3>
          <p className="line-clamp-2 text-xs text-[var(--text-sub)]">
            {link.description}
          </p>
        </div>
      </a>

      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            window.open(link.url, "_blank", "noopener,noreferrer");
          }}
          aria-label="링크 바로가기"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-sub)] shadow-sm transition-colors hover:bg-[var(--hover-bg)] hover:text-[var(--text)]"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-3.5 w-3.5"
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
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            openEdit();
          }}
          aria-label="링크 수정"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-sub)] shadow-sm transition-colors hover:bg-[var(--hover-bg)] hover:text-[var(--text)]"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-3.5 w-3.5"
          >
            <path
              d="M12.9 3.3a1.5 1.5 0 0 1 2.12 2.12L6.8 13.64l-3 .8.8-3L12.9 3.3Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {isEditOpen && (
        <Modal onClose={() => setIsEditOpen(false)}>
          <h2 className="mb-4 text-base font-semibold text-[var(--text)]">
            링크 수정
          </h2>
          <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text)]">
              폴더
              <div className="relative">
                <select
                  value={editFolderId}
                  onChange={(e) => setEditFolderId(e.target.value)}
                  className="input-field w-full appearance-none rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 pr-8 text-base text-[var(--text)]"
                >
                  {folders.map((folder) => (
                    <option key={folder.id} value={folder.id}>
                      {folder.name}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[var(--text-sub)]"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M6 8l4 4 4-4"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text)]">
              제목
              <input
                autoFocus
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="input-field rounded-md border border-[var(--border)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--placeholder)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text)]">
              설명
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={3}
                className="input-field resize-none rounded-md border border-[var(--border)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--placeholder)]"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEditOpen(false)}
                className="btn-secondary rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={!isEditValid}
                className="btn-primary rounded-md px-4 py-2 text-sm font-medium"
              >
                저장
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
