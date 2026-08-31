"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { folders } from "@/lib/data";

export default function NewLinkForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [folderId, setFolderId] = useState(folders[0]?.id ?? "");

  const isValid = url.trim() !== "";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    router.push("/");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text)]">
        링크 주소
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="input-field rounded-md border border-[var(--border)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--placeholder)]"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text)]">
        폴더
        <div className="relative">
          <select
            value={folderId}
            onChange={(e) => setFolderId(e.target.value)}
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
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!isValid}
          className="btn-primary rounded-md px-4 py-2 text-sm font-medium"
        >
          저장
        </button>
        <Link
          href="/"
          className="btn-secondary rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium"
        >
          취소
        </Link>
      </div>
    </form>
  );
}
