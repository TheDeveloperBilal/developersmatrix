'use client';

import type React from 'react';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Link, Copy, Check, Quote, Info, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { extractHeadings } from '@/lib/headings';

function HeadingWithCopy({ level, children, id }: { level: number; children: React.ReactNode; id: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [id]);

  const baseClasses = 'group relative flex items-start gap-2 scroll-mt-24';
  const textClasses = {
    1: 'text-3xl font-bold mt-10 mb-5',
    2: 'text-2xl font-bold mt-10 mb-4',
    3: 'text-xl font-semibold mt-8 mb-3',
    4: 'text-lg font-semibold mt-6 mb-2'
  };

  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;

  return (
    <Tag id={id} className={cn(baseClasses, textClasses[level as keyof typeof textClasses] || textClasses[2])}>
      <span className="flex-1">{children}</span>
      <button
        onClick={handleCopy}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground shrink-0 mt-0.5"
        title="Copy link to heading"
      >
        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Link className="w-4 h-4" />}
      </button>
    </Tag>
  );
}

interface InfoBoxProps {
  type?: 'info' | 'warning' | 'tip' | 'success';
  children: React.ReactNode;
}

export function InfoBox({ type = 'info', children }: InfoBoxProps) {
  const styles = {
    info: {
      border: 'border-blue-200 dark:border-blue-800',
      bg: 'bg-blue-50/60 dark:bg-blue-950/30',
      icon: <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />,
      label: 'Note'
    },
    warning: {
      border: 'border-amber-200 dark:border-amber-800',
      bg: 'bg-amber-50/60 dark:bg-amber-950/30',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
      label: 'Warning'
    },
    tip: {
      border: 'border-violet-200 dark:border-violet-800',
      bg: 'bg-violet-50/60 dark:bg-violet-950/30',
      icon: <Lightbulb className="w-5 h-5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />,
      label: 'Quick Tip'
    },
    success: {
      border: 'border-emerald-200 dark:border-emerald-800',
      bg: 'bg-emerald-50/60 dark:bg-emerald-950/30',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />,
      label: 'Success'
    }
  };

  const style = styles[type];

  return (
    <div className={cn('rounded-xl border p-5 my-6', style.border, style.bg)}>
      <div className="flex gap-3">
        {style.icon}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm mb-1 text-foreground">{style.label}</p>
          <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function BlockQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="relative my-6 pl-6 py-2 border-l-4 border-violet-500 rounded-r-xl bg-gradient-to-r from-violet-50/60 to-transparent dark:from-violet-950/20 dark:to-transparent">
      <Quote className="absolute left-2 -top-2 w-5 h-5 text-violet-400 opacity-50" />
      <p className="text-lg font-medium italic text-foreground leading-relaxed">
        {children}
      </p>
    </blockquote>
  );
}

export function BlogContent({ content }: { content: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle copy button clicks for code blocks
  useEffect(() => {
    if (!containerRef.current) return;
    
    const handleCopy = async (e: Event) => {
      const btn = e.currentTarget as HTMLButtonElement;
      const preBody = btn.closest('.blog-pre')?.querySelector('.blog-pre-body');
      const code = preBody?.querySelector('code');
      if (!code) return;
      
      try {
        await navigator.clipboard.writeText(code.textContent || '');
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline;vertical-align:text-bottom;margin-right:4px;flex-shrink:0;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>Copy';
          btn.classList.remove('copied');
        }, 2000);
      } catch {
        // ignore
      }
    };

    const buttons = containerRef.current.querySelectorAll('.blog-pre-copy-btn');
    buttons.forEach(btn => btn.addEventListener('click', handleCopy));
    
    return () => {
      buttons.forEach(btn => btn.removeEventListener('click', handleCopy));
    };
  }, [content]);

  // Scroll animations — fade in elements as they enter viewport
  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('blog-animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const targets = containerRef.current.querySelectorAll(
      '.blog-p, .blog-ul, .blog-ol, .blog-img, .blog-table, .blog-blockquote, .blog-pre, h2, h3, h4'
    );
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [content]);

  // Add copy-link buttons to headings
  useEffect(() => {
    if (!containerRef.current) return;
    
    const headings = containerRef.current.querySelectorAll('h2.blog-h2, h3.blog-h3, h4.blog-h4');
    
    headings.forEach((heading) => {
      if (heading.querySelector('.blog-heading-copy-btn')) return;
      
      const btn = document.createElement('button');
      btn.className = 'blog-heading-copy-btn';
      btn.type = 'button';
      btn.title = 'Copy link to section';
      btn.setAttribute('aria-label', 'Copy link to section');
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>';
      
      btn.addEventListener('click', async () => {
        const url = `${window.location.origin}${window.location.pathname}#${heading.id}`;
        await navigator.clipboard.writeText(url);
        btn.classList.add('copied');
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>';
        }, 2000);
      });
      
      heading.appendChild(btn);
    });
  }, [content]);

  // Parse markdown-like content to HTML
  const parseContent = (rawContent: string): string => {
    // Helper to generate VS Code-style code block HTML
    const generateCodeBlock = (code: string, lang?: string): string => {
      const language = lang || 'code';
      const escapedCode = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      
      return `<div class="blog-pre">
        <div class="blog-pre-header">
          <div class="blog-pre-header-left">
            <span class="blog-pre-dot red"></span>
            <span class="blog-pre-dot yellow"></span>
            <span class="blog-pre-dot green"></span>
            <span class="blog-pre-lang">${language}</span>
          </div>
          <button class="blog-pre-copy-btn" type="button" title="Copy code">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline;vertical-align:text-bottom;margin-right:4px;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>Copy
          </button>
        </div>
        <div class="blog-pre-body" tabindex="0">
          <code class="blog-precode">${escapedCode}</code>
        </div>
      </div>`;
    };

    const headingIds = extractHeadings(rawContent).map((h) => h.id);

    // Code is taken out before any other rule runs, so headings, bold, lists,
    // links and the bare URL rule never touch it. It goes back in at the very end.
    const codeBlocks: string[] = [];
    const inlineCode: string[] = [];
    const escapeCode = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Normalize line endings to \n for consistent parsing
    let html = rawContent
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/```(\w+)?\n?([\s\S]*?)```/g, (_m: string, lang: string | undefined, code: string) => {
        codeBlocks.push(generateCodeBlock(code, lang).replace(/>\s+</g, '><'));
        return `\n@@CODEBLOCK${codeBlocks.length - 1}@@\n`;
      })
      .replace(/`([^`\n]+)`/g, (_m: string, code: string) => {
        inlineCode.push(`<code class="blog-code">${escapeCode(code)}</code>`);
        return `@@INLINECODE${inlineCode.length - 1}@@`;
      })
      // Escape HTML entities first
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // Blockquotes (> text)
      .replace(/^&gt;\s*(.+?)$/gm, '<blockquote class="quote-block">$1</blockquote>')
      // Headings, # to ####. The page title is the only h1, so a single # becomes an h2.
      .replace(/^(#{1,4}) (.+)$/gm, (_m: string, marks: string, text: string) => {
        const level = marks.length;
        const tag = `h${Math.max(level, 2)}`;
        return `<${tag} id="${headingIds.shift() ?? ''}" class="blog-h${level}">${text}</${tag}>`;
      })
      // Bold
      .replace(/\*\*(.+?)\*\*/g, '<strong class="blog-strong">$1</strong>')
      // Italic
      .replace(/\*(.+?)\*/g, '<em>$1</em>');

    html = html
      // Unordered lists
      .replace(/^(-|\*)\s+(.+)$/gm, '<li class="blog-li">$2</li>')
      // Ordered lists
      .replace(/^(\d+)\.\s+(.+)$/gm, '<li class="blog-oli" data-num="$1">$2</li>')
      // Images ![alt](src). This has to run before the link rule, which would
      // otherwise turn the [alt](src) part into a link and leave a stray "!".
      // Write the size as ![alt](src =800x420) so the text below does not jump
      // when the image loads.
      .replace(/!\[([^\]]*)\]\((\S+) =(\d+)x(\d+)\)/g, '<img src="$2" alt="$1" width="$3" height="$4" class="blog-img" loading="lazy" />')
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="blog-img" loading="lazy" />')
      // Links [text](url). Add a "sponsored" title, [text](url "sponsored"), for a paid
      // or exchanged link: it gets rel="sponsored" as Google requires.
      .replace(/\[([^\]]+)\]\(([^)\s]+)(\s+&quot;sponsored&quot;|\s+"sponsored")?\)/g, (_m: string, text: string, href: string, sponsored?: string) =>
        href.startsWith('/') || href.startsWith('#')
          ? `<a href="${href}" class="blog-link">${text}</a>`
          : `<a href="${href}" class="blog-link" target="_blank" rel="${sponsored ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}">${text}</a>`)
      // Auto-link bare URLs (not already in <a> tags)
      .replace(/(?<!["\'>]|href=\")(https?:\/\/[^\s<>"{}|\^`\[\]]+)/g, '<a href="$1" class="blog-link" target="_blank" rel="noopener noreferrer">$1</a>')
      // Horizontal rule
      .replace(/^---$/gm, '<hr class="blog-hr" />')
      // Tables - simple parsing for | col1 | col2 |
      .replace(/(\|[^\n]+\|\n)(\|[-:\s|]+\|\n)((?:\|[^\n]+\|\n?)+)/g, (match, header, separator, rows) => {
        // trim first: the header line keeps its newline, which used to become an extra empty cell
        const ths = header.trim().split('|').filter(Boolean).map(h => `<th class="blog-th">${h.trim()}</th>`).join('');
        const trs = rows.trim().split('\n').map(row => {
          const tds = row.split('|').filter(Boolean).map(d => `<td class="blog-td">${d.trim()}</td>`).join('');
          return `<tr class="blog-tr">${tds}</tr>`;
        }).join('');
        return `<div class="overflow-x-auto" tabindex="0"><table class="blog-table"><thead class="blog-thead"><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
      })
      // Line breaks
      .replace(/\n\n/g, '\n')
      // Paragraphs - but not lines that already start with HTML tags
      // Wrap every line that is not already a block element. Lines that start with
      // inline markup (bold, a link, inline code) still need their own paragraph,
      // otherwise two of them in a row run together on one line.
      .replace(/^(?!<(?:h[1-6]|ul|ol|li|div|table|blockquote|pre|img|hr|p)[\s>]|$)(.+)$/gm, '<p class="blog-p">$1</p>');

    // Wrap adjacent li elements in ul/ol
    html = html.replace(/(<li class="blog-li">.*?<\/li>\n?)+/g, (match) => {
      const items = match.trim();
      return `<ul class="blog-ul">${items}</ul>`;
    });

    html = html.replace(/(<li class="blog-oli".*?<\/li>\n?)+/g, (match) => {
      const items = match.trim();
      return `<ol class="blog-ol">${items}</ol>`;
    });

    // Wrap adjacent blockquote elements
    html = html.replace(/(<blockquote class="quote-block">.*?<\/blockquote>\n?)+/g, (match) => {
      const items = match.replace(/<blockquote class="quote-block">(.*?)<\/blockquote>/g, '$1\n').trim();
      return `<blockquote class="blog-blockquote">${items}</blockquote>`;
    });

    // Put the code back. A block placeholder sits on its own line, so the paragraph
    // rule wrapped it in a <p>; that wrapper is dropped with it.
    html = html
      .replace(/(?:<p class="blog-p">)?@@CODEBLOCK(\d+)@@(?:<\/p>)?/g, (_m: string, i: string) => codeBlocks[Number(i)])
      .replace(/@@INLINECODE(\d+)@@/g, (_m: string, i: string) => inlineCode[Number(i)]);

    return html;
  };

  const htmlContent = parseContent(content);

  const [feedbackState, setFeedbackState] = useState<'idle' | 'yes' | 'no'>('idle');

  return (
    <>
      <div
        ref={containerRef}
        className="blog-content-wrapper"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
      
      {/* Was this helpful? feedback section */}
      <div className="blog-feedback">
        <p className="blog-feedback-label">Was this article helpful?</p>
        <div className="blog-feedback-buttons">
          <button
            className={`blog-feedback-btn ${feedbackState === 'yes' ? 'active' : ''}`}
            onClick={() => setFeedbackState('yes')}
            disabled={feedbackState !== 'idle'}
          >
            {feedbackState === 'yes' ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Thanks for your feedback!
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                Yes, it helped
              </>
            )}
          </button>
          <button
            className={`blog-feedback-btn ${feedbackState === 'no' ? 'active' : ''}`}
            onClick={() => setFeedbackState('no')}
            disabled={feedbackState !== 'idle'}
          >
            {feedbackState === 'no' ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Thanks for your feedback!
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 2.7l1.38 9a2 2 0 0 0 2 1.3H10M17 2h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"/></svg>
                Not really
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
