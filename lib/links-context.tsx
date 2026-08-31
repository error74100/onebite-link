"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { links as initialLinks, type LinkItem } from "@/lib/data";

type AddLinkInput = {
  url: string;
  folderId: string;
  title: string;
  description: string;
  thumbnail: string;
};

type UpdateLinkInput = {
  folderId: string;
  title: string;
  description: string;
};

type LinksContextValue = {
  links: LinkItem[];
  addLink: (input: AddLinkInput) => void;
  updateLink: (id: string, updates: UpdateLinkInput) => void;
};

const LinksContext = createContext<LinksContextValue | null>(null);

export function LinksProvider({ children }: { children: ReactNode }) {
  const [links, setLinks] = useState<LinkItem[]>(initialLinks);

  const addLink = useCallback((input: AddLinkInput) => {
    setLinks((prev) => [...prev, { id: `link-${Date.now()}`, ...input }]);
  }, []);

  const updateLink = useCallback((id: string, updates: UpdateLinkInput) => {
    setLinks((prev) =>
      prev.map((link) => (link.id === id ? { ...link, ...updates } : link)),
    );
  }, []);

  return (
    <LinksContext.Provider value={{ links, addLink, updateLink }}>
      {children}
    </LinksContext.Provider>
  );
}

export function useLinks() {
  const context = useContext(LinksContext);
  if (!context) {
    throw new Error("useLinks must be used within a LinksProvider");
  }
  return context;
}
