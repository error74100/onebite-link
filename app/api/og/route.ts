import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const targetUrl = request.nextUrl.searchParams.get("url");

  if (!targetUrl) {
    return NextResponse.json(
      { error: "url query parameter is required" },
      { status: 400 },
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(targetUrl);
  } catch {
    return NextResponse.json({ error: "invalid url" }, { status: 400 });
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return NextResponse.json({ error: "unsupported protocol" }, { status: 400 });
  }

  try {
    const response = await fetch(parsedUrl.toString(), {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; OnebiteLinkBot/1.0; +https://onebite-link.local)",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `failed to fetch url (${response.status})` },
        { status: 502 },
      );
    }

    const html = await response.text();

    return NextResponse.json({
      title:
        extractMeta(html, ["og:title", "twitter:title"]) ??
        extractTitleTag(html) ??
        "",
      description:
        extractMeta(html, ["og:description", "twitter:description", "description"]) ??
        "",
      image: resolveUrl(
        extractMeta(html, ["og:image", "twitter:image"]),
        response.url,
      ),
      url: response.url,
    });
  } catch {
    return NextResponse.json(
      { error: "failed to fetch open graph data" },
      { status: 502 },
    );
  }
}

function extractMeta(html: string, keys: string[]): string | null {
  for (const key of keys) {
    const escapedKey = escapeRegExp(key);
    const contentAfter = new RegExp(
      `<meta[^>]+(?:property|name)=["']${escapedKey}["'][^>]*content=["']([^"']*)["'][^>]*>`,
      "i",
    );
    const contentBefore = new RegExp(
      `<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${escapedKey}["'][^>]*>`,
      "i",
    );
    const match = html.match(contentAfter) ?? html.match(contentBefore);
    if (match?.[1]) {
      return decodeHtmlEntities(match[1]);
    }
  }
  return null;
}

function extractTitleTag(html: string): string | null {
  const match = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return match?.[1] ? decodeHtmlEntities(match[1].trim()) : null;
}

function resolveUrl(value: string | null, baseUrl: string): string {
  if (!value) return "";
  try {
    return new URL(value, baseUrl).toString();
  } catch {
    return "";
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&apos;/g, "'");
}
