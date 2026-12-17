import fs from 'node:fs';
import path from 'node:path';
import type { CollectionEntry } from 'astro:content';

export const REQUIRED_BODY_SECTIONS = [
  'About the machine',
  'Before you start',
  'Materials',
  'Startup and shutdown order',
  'Operating procedure',
  'If something goes wrong',
  'Maintenance and periodic checks',
  'Logbook information',
] as const;

// Matches [TODO: ...] as well as unfilled laboratory [placeholder] tokens,
// while excluding Markdown links [text](url) and the literal phrase [square brackets].
const PLACEHOLDER_PATTERN = /\[(?!(?:square brackets\]|[^\]]+\]\())([^\]\n]+)\]/g;

function countPlaceholdersInValue(value: unknown): number {
  if (typeof value === 'string') {
    const matches = value.match(PLACEHOLDER_PATTERN);
    return matches ? matches.length : 0;
  }
  if (Array.isArray(value)) {
    return value.reduce((sum, item) => sum + countPlaceholdersInValue(item), 0);
  }
  if (value && typeof value === 'object') {
    return Object.values(value).reduce((sum, v) => sum + countPlaceholdersInValue(v), 0);
  }
  return 0;
}

function normalizeHeading(raw: string): string {
  return raw
    .trim()
    .replace(/^\d+\.\s*/, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export interface ParsedSections {
  preManualMarkdown: string;
  logbookMarkdown: string;
  todoCount: number;
  componentAnchors: Array<{ id: string; name: string; role: string }>;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}

export function normalizeManualHref(file: string): string {
  if (file.startsWith('/manuals/')) return file;
  if (file.startsWith('manuals/')) return `/${file}`;
  return `/manuals/${file.replace(/^\/+/, '')}`;
}

/**
 * Adds data-label attributes to Markdown table cells from their <thead> column headers
 * so narrow (360px) screens can stack table rows cleanly without horizontal scrolling.
 */
export function enhanceMarkdownTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (_tableMatch, inner: string) => {
    const theadMatch = inner.match(/<thead>([\s\S]*?)<\/thead>/);
    const headers: string[] = [];
    if (theadMatch) {
      const thRegex = /<th[^>]*>([\s\S]*?)<\/th>/g;
      let m: RegExpExecArray | null;
      while ((m = thRegex.exec(theadMatch[1])) !== null) {
        headers.push(m[1].replace(/<[^>]+>/g, '').trim());
      }
    }

    if (headers.length === 0) {
      return `<div class="md-table-wrap"><table>${inner}</table></div>`;
    }

    const enhancedInner = inner.replace(/<tbody>([\s\S]*?)<\/tbody>/g, (_tbMatch, tbBody: string) => {
      const updatedRows = tbBody.replace(/<tr>([\s\S]*?)<\/tr>/g, (_trMatch, rowContent: string) => {
        let colIndex = 0;
        const updatedCells = rowContent.replace(/<td([^>]*)>/g, (_tdMatch, attrs: string) => {
          const label = headers[colIndex] ?? '';
          colIndex += 1;
          const escaped = label.replace(/"/g, '&quot;');
          return `<td${attrs} data-label="${escaped}">`;
        });
        return `<tr>${updatedCells}</tr>`;
      });
      return `<tbody>${updatedRows}</tbody>`;
    });

    return `<div class="md-table-wrap"><table>${enhancedInner}</table></div>`;
  });
}

export function validateAndPrepareDevice(entry: CollectionEntry<'devices'>): ParsedSections {
  const { id, data, body } = entry;

  if (id !== data.slug) {
    throw new Error(
      `[SOP validation] Device file "${id}.md" has mismatched frontmatter slug "${data.slug}". Permanent slug and filename must match.`,
    );
  }

  if (!body || !body.trim()) {
    throw new Error(`[SOP validation] Device "${data.slug}" has an empty Markdown body.`);
  }

  // Validate manual files exist in public/manuals/ unless marked as placeholder/TODO
  for (const manual of data.manuals) {
    const isPlaceholder = /\[[^\]]+\]/.test(manual.file);
    if (isPlaceholder) {
      continue;
    }
    const href = normalizeManualHref(manual.file);
    const diskPath = path.join(process.cwd(), 'public', href.replace(/^\/+/, ''));
    if (!fs.existsSync(diskPath)) {
      throw new Error(
        `[SOP validation] Device "${data.slug}" references missing manual file "${href}" (expected at ${diskPath}).`,
      );
    }
  }

  // Parse top-level H2 sections (## ...) while ignoring fenced code blocks
  const lines = body.split(/\r?\n/);
  const h2Blocks: Array<{ rawHeading: string; normalized: string; lines: string[] }> = [];
  let inFence = false;
  let currentBlock: { rawHeading: string; normalized: string; lines: string[] } | null = null;

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
    }
    const match = !inFence ? line.match(/^##\s+(.+)$/) : null;
    if (match) {
      if (currentBlock) {
        h2Blocks.push(currentBlock);
      }
      const rawHeading = match[1].trim();
      currentBlock = {
        rawHeading,
        normalized: normalizeHeading(rawHeading),
        lines: [line],
      };
    } else if (currentBlock) {
      currentBlock.lines.push(line);
    } else if (line.trim() !== '') {
      throw new Error(
        `[SOP validation] Device "${data.slug}" has content before the first "## " section heading: "${line}".`,
      );
    }
  }
  if (currentBlock) {
    h2Blocks.push(currentBlock);
  }

  // Check that all required body sections exist in exact order
  const requiredNormalized = REQUIRED_BODY_SECTIONS.map((s) => s.toLowerCase());
  let searchFrom = 0;
  for (let i = 0; i < requiredNormalized.length; i++) {
    const target = requiredNormalized[i];
    const foundIdx = h2Blocks.findIndex((b, idx) => idx >= searchFrom && b.normalized === target);
    if (foundIdx === -1) {
      const existsAnywhere = h2Blocks.some((b) => b.normalized === target);
      if (existsAnywhere) {
        throw new Error(
          `[SOP validation] Device "${data.slug}" has section "## ${REQUIRED_BODY_SECTIONS[i]}" out of order.`,
        );
      }
      throw new Error(
        `[SOP validation] Device "${data.slug}" is missing required section "## ${REQUIRED_BODY_SECTIONS[i]}".`,
      );
    }
    searchFrom = foundIdx + 1;
  }

  const logbookTarget = 'logbook information';
  const logbookIdx = h2Blocks.findIndex((b) => b.normalized === logbookTarget);
  const preManualBlocks = h2Blocks.slice(0, logbookIdx);
  const logbookBlocks = h2Blocks.slice(logbookIdx);

  const preManualMarkdown = preManualBlocks.map((b) => b.lines.join('\n')).join('\n\n');
  const logbookMarkdown = logbookBlocks.map((b) => b.lines.join('\n')).join('\n\n');

  // Collect all H2/H3 headings in order so ComponentNav can jump to the best matching subsection or section
  const allHeadings: Array<{ level: number; text: string; id: string }> = [];
  inFence = false;
  for (const line of lines) {
    if (/^```/.test(line.trim())) inFence = !inFence;
    if (inFence) continue;
    const h = line.match(/^(#{2,3})\s+(.+)$/);
    if (h) {
      const text = h[2].trim();
      allHeadings.push({
        level: h[1].length,
        text,
        id: slugifyHeading(text),
      });
    }
  }

  const usedIds = new Set<string>();
  const componentAnchors = data.components.map((comp, compIdx) => {
    const tokens = comp.name
      .toLowerCase()
      .split(/[\s-]+/)
      .filter((t) => t.length > 2 && t !== 'and' && t !== 'the' && t !== 'system');

    const matchedH3 =
      allHeadings.find(
        (h) => h.level === 3 && h.text.toLowerCase().includes(comp.name.toLowerCase()),
      ) ||
      allHeadings.find(
        (h) => h.level === 3 && tokens.some((tok) => h.text.toLowerCase().includes(tok)),
      );

    if (matchedH3) {
      usedIds.add(matchedH3.id);
      return { id: matchedH3.id, name: comp.name, role: comp.role };
    }

    // Primary machine (compIdx === 0) anchors to "About the machine" unless a dedicated H3 exists;
    // supporting components search operational sections after "About the machine".
    const candidateBlocks = compIdx === 0
      ? [preManualBlocks[0]]
      : preManualBlocks.length > 1
        ? preManualBlocks.slice(1)
        : preManualBlocks;

    const scored = candidateBlocks
      .map((b) => {
        const blockText = b.lines.join('\n').toLowerCase();
        const score = tokens.reduce(
          (sum, tok) => sum + (blockText.split(tok).length - 1),
          0,
        );
        return { id: slugifyHeading(b.rawHeading), score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    const best = scored.find((item) => !usedIds.has(item.id)) ?? scored[0];
    const targetId = best ? best.id : slugifyHeading(preManualBlocks[0].rawHeading);
    usedIds.add(targetId);

    return {
      id: targetId,
      name: comp.name,
      role: comp.role,
    };
  });

  const todoCount = countPlaceholdersInValue(data) + countPlaceholdersInValue(body);

  return {
    preManualMarkdown,
    logbookMarkdown,
    todoCount,
    componentAnchors,
  };
}
