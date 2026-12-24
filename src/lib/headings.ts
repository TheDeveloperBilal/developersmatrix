/**
 * Headings of a blog post's Markdown, each with the id its element gets on the page.
 * The article body and the table of contents both read this list, so their links always match.
 */
export interface ContentHeading {
  id: string;
  text: string;
  level: number;
}

const plainText = (heading: string) =>
  heading
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*|[*`]/g, '')
    .trim();

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);

export function extractHeadings(content: string): ContentHeading[] {
  const withoutCode = content.replace(/\r\n?/g, '\n').replace(/```[\s\S]*?```/g, '');
  const used = new Map<string, number>();

  return [...withoutCode.matchAll(/^(#{1,4}) (.+)$/gm)].map(([, marks, raw]) => {
    const text = plainText(raw);
    const base = slugify(text) || 'section';
    const count = (used.get(base) ?? 0) + 1;
    used.set(base, count);
    return { id: count === 1 ? base : `${base}-${count}`, text, level: marks.length };
  });
}
