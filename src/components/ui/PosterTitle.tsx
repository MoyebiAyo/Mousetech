import type { CSSProperties } from "react";

/** Advance widths of Archivo at 62% width and 900 weight, in em. Lets the server size each line to fit. */
const advance: Record<string, number> = {
  A: 0.53, B: 0.498, C: 0.513, D: 0.509, E: 0.462, F: 0.402, G: 0.543, H: 0.513, I: 0.263, J: 0.453, K: 0.51, L: 0.432,
  M: 0.705, N: 0.518, O: 0.554, P: 0.485, Q: 0.554, R: 0.509, S: 0.469, T: 0.475, U: 0.503, V: 0.49, W: 0.729, X: 0.5,
  Y: 0.481, Z: 0.475, " ": 0.19, ".": 0.222, ",": 0.222, "'": 0.213, "’": 0.204, "?": 0.424, "!": 0.266, "-": 0.24, "&": 0.566,
};

const widthOf = (line: string) =>
  Array.from(line.toUpperCase()).reduce((sum, letter) => sum + (advance[letter] ?? 0.48) - 0.02, 0.03);

/** Short words that read better on the same line as the word after them. */
const joiners = new Set(["a", "all", "an", "and", "ask", "in", "like", "next", "not", "of", "the", "to", "we", "which"]);

function phoneLines(title: string) {
  const lines: string[] = [];
  let line = "";
  title.split(" ").forEach((word, i, words) => {
    line = line ? `${line} ${word}` : word;
    if (!joiners.has(word.toLowerCase()) || i === words.length - 1) {
      lines.push(line);
      line = "";
    }
  });
  return lines;
}

/** Joins phone lines into the fewest wide-screen lines, as even as possible. */
function wideLines(lines: string[], maxChars: number) {
  let best = lines.map((line) => [line]);
  let bestScore = Infinity;
  for (let cuts = 0; cuts < 1 << (lines.length - 1); cuts += 1) {
    const groups: string[][] = [[lines[0]]];
    lines.slice(1).forEach((line, i) => (cuts & (1 << i) ? groups.push([line]) : groups[groups.length - 1].push(line)));
    const longest = Math.max(...groups.map((group) => group.join(" ").length));
    if (longest > maxChars && groups.length < lines.length) continue;
    const score = groups.length * 100 + longest;
    if (score < bestScore) [best, bestScore] = [groups, score];
  }
  return best;
}

type PosterTitleProps = { title: string; as?: "h1" | "h2"; maxChars?: number };

/** Sizes for a title, shared with whatever sits on top of it. */
export function posterVars(title: string, maxChars = 13) {
  const phone = phoneLines(title);
  const wide = wideLines(phone, maxChars);
  const widths = wide.map((group) => widthOf(group.join(" ")));
  const fit = Math.max(...widths);
  const extra = Math.max(0, phone.length - 2);
  return {
    // phones
    "--cap": ["44vw", "37vw", "30vw"][Math.min(extra, 2)],
    "--shrink": 1 - Math.min(extra, 2) * 0.17,
    "--last": widthOf(phone[phone.length - 1]).toFixed(3),
    // wide screens: longest row, and how many rows sit under it
    "--fit": fit.toFixed(3),
    "--below": wide.length - 1 - widths.lastIndexOf(fit),
    "--rows": wide.length,
  } as CSSProperties;
}

/** Phones: every line fills the screen width. Wider screens: one size, fitted to the page. */
export default function PosterTitle({ title, as: Tag = "h1", maxChars = 13 }: PosterTitleProps) {
  const groups = wideLines(phoneLines(title), maxChars);
  return (
    <Tag className="giant poster">
      {groups.map((group, g) => (
        <span key={g} className="poster-row">
          {group.map((line) => (
            <span key={line} data-line className="poster-line" style={{ "--w": widthOf(line).toFixed(3) } as CSSProperties}>
              {line}{" "}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
