export type Folder = {
  id: string;
  name: string;
  linkCount: number;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description: string;
  thumbnail?: string;
  folderId: string;
};

export const folders: Folder[] = [
  { id: "dev", name: "개발", linkCount: 8 },
  { id: "design", name: "디자인", linkCount: 5 },
  { id: "article", name: "읽을거리", linkCount: 12 },
];

export const links: LinkItem[] = [
  {
    id: "1",
    title: "Next.js Documentation",
    url: "https://nextjs.org/docs",
    description: "Next.js의 공식 문서 모음입니다.",
    folderId: "dev",
  },
  {
    id: "2",
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org",
    description: "웹 표준 기술을 정리한 참고 문서입니다.",
    folderId: "dev",
  },
  {
    id: "3",
    title: "Tailwind CSS",
    url: "https://tailwindcss.com",
    description: "유틸리티 우선 CSS 프레임워크 공식 사이트입니다.",
    folderId: "design",
  },
  {
    id: "4",
    title: "TypeScript Handbook",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    description: "타입스크립트 공식 핸드북입니다.",
    folderId: "dev",
  },
  {
    id: "5",
    title: "Dribbble",
    url: "https://dribbble.com",
    description: "디자인 영감을 얻을 수 있는 커뮤니티입니다.",
    folderId: "design",
  },
  {
    id: "6",
    title: "Velog",
    url: "https://velog.io",
    description: "개발자들이 글을 공유하는 블로그 플랫폼입니다.",
    folderId: "article",
  },
];
