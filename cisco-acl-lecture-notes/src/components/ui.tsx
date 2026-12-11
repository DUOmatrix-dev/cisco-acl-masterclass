import { useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ---------------------------------- Icons --------------------------------- */
export const Icon = {
  Chevron: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  ),
  Copy: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  Check: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  Search: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  ),
  X: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  Menu: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  ),
  Book: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  Shield: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Terminal: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m4 17 6-5-6-5M12 19h8" />
    </svg>
  ),
  Info: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-5M12 8h.01" />
    </svg>
  ),
  Warning: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  ),
  Lightbulb: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    </svg>
  ),
  Target: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
    </svg>
  ),
  ArrowRight: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  ArrowLeft: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  ),
  List: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </svg>
  ),
  Print: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 14h12v8H6z" />
    </svg>
  ),
  Sun: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  Moon: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  ),
};

/* --------------------------------- Callout -------------------------------- */
type CalloutKind = "info" | "warn" | "tip" | "key";

const calloutStyles: Record<CalloutKind, { wrap: string; icon: string; label: string }> = {
  info: {
    wrap: "border-sky-300/70 bg-sky-50/70 dark:border-sky-500/30 dark:bg-sky-500/10",
    icon: "text-sky-600 dark:text-sky-400",
    label: "Note",
  },
  warn: {
    wrap: "border-amber-300/80 bg-amber-50/80 dark:border-amber-500/30 dark:bg-amber-500/10",
    icon: "text-amber-600 dark:text-amber-400",
    label: "Caution",
  },
  tip: {
    wrap: "border-emerald-300/70 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10",
    icon: "text-emerald-600 dark:text-emerald-400",
    label: "Tip",
  },
  key: {
    wrap: "border-violet-300/70 bg-violet-50/70 dark:border-violet-500/30 dark:bg-violet-500/10",
    icon: "text-violet-600 dark:text-violet-400",
    label: "Key Concept",
  },
};

export function Callout({
  kind = "info",
  title,
  children,
}: {
  kind?: CalloutKind;
  title?: string;
  children: ReactNode;
}) {
  const s = calloutStyles[kind];
  const IconC = kind === "warn" ? Icon.Warning : kind === "tip" ? Icon.Lightbulb : kind === "key" ? Icon.Target : Icon.Info;
  return (
    <div className={cn("my-5 flex gap-3 rounded-xl border p-4", s.wrap)}>
      <IconC className={cn("mt-0.5 h-5 w-5 shrink-0", s.icon)} />
      <div className="min-w-0 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
        <p className="font-semibold text-slate-900 dark:text-white">{title ?? s.label}</p>
        <div className="mt-1 [&_code]:text-[13px] [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-white">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Code ---------------------------------- */
type Lang = "ios" | "text" | "plain";

const langLabel: Record<Lang, string> = {
  ios: "Cisco IOS",
  text: "Output",
  plain: "Text",
};

function highlight(line: string, lang: Lang) {
  if (lang === "plain") return <>{line}</>;
  const parts: ReactNode[] = [];
  // split on comments
  const commentIdx = line.indexOf("!");
  let code = line;
  let comment = "";
  if (commentIdx > -1 && !line.startsWith("!")) {
    code = line.slice(0, commentIdx);
    comment = line.slice(commentIdx);
  } else if (line.startsWith("!")) {
    comment = line;
    code = "";
  }

  const tokens = code.split(/(\s+)/);
  tokens.forEach((t, i) => {
    if (/^\s+$/.test(t)) {
      parts.push(<span key={i}>{t}</span>);
      return;
    }
    let cls = "";
    if (/^(permit|deny|ip|access-list|interface|no|exit|enable|configure terminal|hostname|end|show|copy|ping|traceroute|shutdown|address)$/i.test(t)) {
      cls = "text-emerald-300";
    } else if (/^(access-group|standard|extended|in|out)$/i.test(t)) {
      cls = "text-amber-300";
    } else if (/^(tcp|udp|icmp|ip|any|host|eq|range|established)$/i.test(t)) {
      cls = "text-sky-300";
    } else if (/^\d{1,3}(\.\d{1,3}){3}$/.test(t) || /^[\d.]+$/.test(t)) {
      cls = "text-violet-300";
    } else if (/^[\w-]+$/.test(t) && t.length > 2 && !/^(R1|PC)$/.test(t)) {
      cls = "text-slate-200";
    }
    parts.push(
      <span key={i} className={cls}>
        {t}
      </span>,
    );
  });

  return (
    <>
      {parts}
      {comment && <span className="text-slate-500 italic">{comment}</span>}
    </>
  );
}

export function CodeBlock({
  code,
  lang = "ios",
  title,
  wrap = false,
}: {
  code: string;
  lang?: Lang;
  title?: string;
  wrap?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\t/g, "  ").split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="group relative my-5 overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900 shadow-lg shadow-slate-900/10">
      <div className="flex items-center justify-between border-b border-slate-700/60 bg-slate-800/70 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </span>
          <span className="ml-2 text-[12px] font-medium tracking-wide text-slate-400">
            {title ?? langLabel[lang]}
          </span>
        </div>
        <button
          onClick={copy}
          className={cn(
            "flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] font-medium transition-colors",
            copied ? "text-emerald-400" : "text-slate-400 hover:bg-slate-700/60 hover:text-slate-100",
          )}
          aria-label="Copy code"
        >
          {copied ? <Icon.Check className="h-3.5 w-3.5" /> : <Icon.Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        className={cn(
          "overflow-x-auto p-4 text-[13px] leading-relaxed text-slate-200",
          wrap ? "whitespace-pre-wrap break-words" : "",
        )}
      >
        <code>
          {lines.map((l, i) => (
            <div key={i} className="min-w-max">
              {l.trim() === "" ? "\u00A0" : highlight(l, lang)}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

/* ---------------------------------- Table --------------------------------- */
export function DataTable({
  head,
  rows,
  className,
}: {
  head: string[];
  rows: ReactNode[][];
  className?: string;
}) {
  return (
    <div className={cn("my-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/60", className)}>
      <table className="w-full border-collapse text-left text-[14px]">
        <thead>
          <tr className="bg-slate-100/90 dark:bg-slate-800/80">
            {head.map((h, i) => (
              <th
                key={i}
                className="border-b border-slate-200 px-4 py-3 text-[12px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr
              key={ri}
              className={cn(
                "border-b border-slate-100 last:border-0 dark:border-slate-800",
                ri % 2 === 1 && "bg-slate-50/60 dark:bg-slate-800/30",
              )}
            >
              {r.map((c, ci) => (
                <td
                  key={ci}
                  className="px-4 py-3 align-top leading-relaxed text-slate-700 dark:text-slate-200 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-violet-700 dark:[&_code]:bg-slate-800 dark:[&_code]:text-violet-300"
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* -------------------------------- Bullets --------------------------------- */
export function Bullets({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn("my-4 space-y-2", className)}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
          <span className="min-w-0 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-violet-700 dark:[&_code]:bg-slate-800 dark:[&_code]:text-violet-300 [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-white">
            {it}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* -------------------------------- Numbered -------------------------------- */
export function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <ol className="my-4 space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-[12px] font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
            {i + 1}
          </span>
          <span className="min-w-0 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-violet-700 dark:[&_code]:bg-slate-800 dark:[&_code]:text-violet-300 [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-white">
            {it}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* -------------------------------- Paragraph -------------------------------- */
export function P({ children }: { children: ReactNode }) {
  return (
    <p className="my-3.5 text-[15.5px] leading-[1.75] text-slate-700 dark:text-slate-200 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-violet-700 dark:[&_code]:bg-slate-800 dark:[&_code]:text-violet-300 [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-white">
      {children}
    </p>
  );
}

/* ---------------------------------- Quiz ---------------------------------- */
export function Quiz({ q, options, answer, explanation }: { q: string; options: string[]; answer: number; explanation: string }) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  return (
    <div className="my-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/50">
      <p className="text-[15px] font-semibold text-slate-900 dark:text-white">{q}</p>
      <div className="mt-3 space-y-2">
        {options.map((o, i) => {
          const isCorrect = i === answer;
          const isPicked = picked === i;
          return (
            <button
              key={i}
              onClick={() => setPicked(i)}
              disabled={done}
              className={cn(
                "flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[14px] transition-all",
                !done && "border-slate-200 hover:border-violet-400 hover:bg-violet-50/50 dark:border-slate-700 dark:hover:border-violet-500/60 dark:hover:bg-violet-500/10",
                done && isCorrect && "border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-200",
                done && isPicked && !isCorrect && "border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-500/60 dark:bg-rose-500/15 dark:text-rose-200",
                done && !isCorrect && !isPicked && "border-slate-200 opacity-60 dark:border-slate-700",
              )}
            >
              <span
                className={cn(
                  "mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold",
                  done && isCorrect && "border-emerald-500 bg-emerald-500 text-white",
                  done && isPicked && !isCorrect && "border-rose-500 bg-rose-500 text-white",
                  !done && "border-slate-300 text-slate-500 dark:border-slate-600",
                )}
              >
                {done && isCorrect ? <Icon.Check className="h-3 w-3" /> : done && isPicked ? <Icon.X className="h-3 w-3" /> : String.fromCharCode(65 + i)}
              </span>
              <span className="min-w-0">{o}</span>
            </button>
          );
        })}
      </div>
      {done && (
        <div className="mt-3 rounded-lg bg-slate-100/80 p-3 text-[13.5px] leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <span className="font-semibold text-slate-900 dark:text-white">Why: </span>
          {explanation}
        </div>
      )}
    </div>
  );
}
