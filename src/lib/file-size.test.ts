import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const MAX_LINES = 300;
const SRC_ROOT = path.resolve(process.cwd(), "src");
const EXTENSIONS = new Set([".ts", ".tsx", ".css"]);

function collectSourceFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = path.join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files.push(...collectSourceFiles(fullPath));
    } else if (EXTENSIONS.has(path.extname(entry))) {
      files.push(fullPath);
    }
  }
  return files;
}

function countLines(content: string): number {
  if (content.length === 0) {
    return 0;
  }
  const lines = content.split(/\r?\n/);
  return content.endsWith("\n") ? lines.length - 1 : lines.length;
}

describe("source file size limit", () => {
  it(`keeps every .ts, .tsx, and .css file under src/ at most ${MAX_LINES} lines`, () => {
    const files = collectSourceFiles(SRC_ROOT);
    const violations = files
      .map((fullPath) => {
        const lineCount = countLines(readFileSync(fullPath, "utf8"));
        const relPath = path
          .relative(process.cwd(), fullPath)
          .replace(/\\/g, "/");
        return { path: relPath, lines: lineCount };
      })
      .filter((item) => item.lines > MAX_LINES);

    expect(
      violations,
      violations
        .map((v) => `${v.path}: ${v.lines} lines (max ${MAX_LINES})`)
        .join("\n")
    ).toEqual([]);
  });
});
