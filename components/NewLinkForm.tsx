"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewLinkForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");

  const isValid = url.trim() !== "";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    router.push("/");
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-4">
      <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        링크 주소
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="rounded-md border border-black/8 px-3 py-2 text-sm text-zinc-900 dark:border-white/[.145] dark:bg-transparent dark:text-zinc-50"
        />
      </label>
      <button
        type="submit"
        disabled={!isValid}
        className="w-fit rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors disabled:opacity-40 hover:enabled:bg-[#383838] dark:hover:enabled:bg-[#ccc]"
      >
        저장
      </button>
    </form>
  );
}
