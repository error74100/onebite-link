"use client";

import { useState } from "react";
import { useFolders } from "@/lib/folders-context";
import Modal from "./Modal";

export default function NewFolderButton() {
  const { addFolder } = useFolders();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  const isValid = name.trim() !== "";

  function handleClose() {
    setIsOpen(false);
    setName("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    addFolder(name);
    handleClose();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="btn-secondary rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium"
      >
        + 새 폴더
      </button>

      {isOpen && (
        <Modal onClose={handleClose}>
          <h2 className="mb-4 text-base font-semibold text-[var(--text)]">
            새 폴더
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text)]">
              폴더 이름
              <input
                autoFocus
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="폴더 이름을 입력하세요"
                className="input-field rounded-md border border-[var(--border)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--placeholder)]"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="btn-secondary rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={!isValid}
                className="btn-primary rounded-md px-4 py-2 text-sm font-medium"
              >
                저장
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
