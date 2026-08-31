"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Folder } from "@/lib/data";
import { useFolders } from "@/lib/folders-context";
import Modal from "./Modal";

type FolderListItemProps = {
  folder: Folder;
  isActive: boolean;
};

export default function FolderListItem({ folder, isActive }: FolderListItemProps) {
  const router = useRouter();
  const { renameFolder, deleteFolder } = useFolders();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editName, setEditName] = useState(folder.name);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const isEditValid = editName.trim() !== "";

  function openEdit() {
    setEditName(folder.name);
    setIsEditOpen(true);
  }

  function handleEditSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isEditValid) return;

    renameFolder(folder.id, editName);
    setIsEditOpen(false);
  }

  function handleDelete() {
    deleteFolder(folder.id);
    setIsConfirmOpen(false);
    if (isActive) {
      router.push("/");
    }
  }

  const actionButtonClass = isActive
    ? "text-white/80 hover:text-white"
    : "text-[var(--text-sub)] hover:text-[var(--text)]";

  return (
    <li className="group relative">
      <Link
        href={`/folder/${folder.id}`}
        className={`nav-link flex w-full items-center gap-2 rounded-md py-2 pr-14 pl-3 text-left text-sm ${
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
          className={`text-xs transition-opacity group-hover:opacity-0 ${
            isActive ? "text-white/80" : "text-[var(--text-sub)]"
          }`}
        >
          {folder.linkCount}
        </span>
      </Link>
      <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            openEdit();
          }}
          aria-label={`${folder.name} 폴더 이름 수정`}
          className={`rounded p-1 ${actionButtonClass}`}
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
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setIsConfirmOpen(true);
          }}
          aria-label={`${folder.name} 폴더 삭제`}
          className={`rounded p-1 ${isActive ? "text-white/80 hover:text-white" : "text-[var(--text-sub)] hover:text-[var(--error)]"}`}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-3.5 w-3.5"
          >
            <path
              d="M4.5 6h11M8 6V4.5A1.5 1.5 0 0 1 9.5 3h1A1.5 1.5 0 0 1 12 4.5V6m-6.5 0 .6 9.4A1.5 1.5 0 0 0 7.6 17h4.8a1.5 1.5 0 0 0 1.5-1.6L14.5 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {isEditOpen && (
        <Modal onClose={() => setIsEditOpen(false)}>
          <h2 className="mb-4 text-base font-semibold text-[var(--text)]">
            폴더 이름 수정
          </h2>
          <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text)]">
              폴더 이름
              <input
                autoFocus
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="폴더 이름을 입력하세요"
                className="input-field rounded-md border border-[var(--border)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--placeholder)]"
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

      {isConfirmOpen && (
        <Modal onClose={() => setIsConfirmOpen(false)}>
          <h2 className="mb-2 text-base font-semibold text-[var(--text)]">
            폴더 삭제
          </h2>
          <p className="mb-6 text-sm text-[var(--text-sub)]">
            &apos;{folder.name}&apos; 폴더를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsConfirmOpen(false)}
              className="btn-secondary rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-md bg-[var(--error)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              삭제
            </button>
          </div>
        </Modal>
      )}
    </li>
  );
}
