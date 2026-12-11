import { useEffect, useMemo, useState } from "react";
import { cn } from "@/utils/cn";
import { groups, sections } from "@/data/lesson";
import { Icon } from "@/components/ui";
import * as P1 from "@/content/part1";
import * as P2 from "@/content/part2";

const sectionContent: Record<string, () => React.ReactElement> = {
  outcomes: P1.Outcomes,
  introduction: P1.Introduction,
  processing: P1.Processing,
  terminology: P1.Terminology,
  types: P1.Types,
  wildcard: P1.Wildcard,
  ports: P1.Ports,
  direction: P1.Direction,
  process: P1.ConfigurationProcess,
  lab1: P2.Lab1,
  lab2: P2.Lab2,
  lab3: P2.Lab3,
  verify: P2.Verify,
  editing: P2.Editing,
  troubleshooting: P2.Troubleshooting,
  bestpractices: P2.BestPractices,
  compare: P2.Comparison,
  questions: P2.Questions,
  assessment: P2.Assessment,
  answers: P2.Answers,
  glossary: P2.Glossary,
  takeaways: P2.Takeaways,
};

/* Search index: plain-text snippets for full-text search */
const searchIndex: { id: string; title: string; body: string }[] = [
  {
    id: "outcomes",
    title: "Learning Outcomes",
    body: "explain what an access control list is standard extended numbered named permit deny wildcard mask interface direction configure test troubleshoot document packet tracer",
  },
  {
    id: "introduction",
    title: "Introduction to ACLs",
    body: "access control list ordered set of rules router layer 3 switch permit denied packets security guard building block unwanted traffic services web dns ssh telnet security policy",
  },
  {
    id: "processing",
    title: "How an ACL Processes Packets",
    body: "first matching entry implicit deny any receive packet examine top to bottom ordered rules drop",
  },
  {
    id: "terminology",
    title: "Important ACL Terminology",
    body: "ace acl entry source address destination address wildcard mask inbound outbound host keyword any keyword",
  },
  {
    id: "types",
    title: "Types of IPv4 ACLs",
    body: "standard acl source only extended acl destination protocol tcp udp port numbered 1-99 100-199 1300-1999 2000-2699 named",
  },
  {
    id: "wildcard",
    title: "Understanding Wildcard Masks",
    body: "wildcard mask 0.0.0.255 0.0.0.63 subnet mask inverse bits ignore match 255.255.255.0 /24 /26 /30 host any",
  },
  {
    id: "ports",
    title: "TCP/UDP Port Numbers",
    body: "http 80 https 443 dns 53 ftp 21 ssh 22 telnet 23 smtp 25 pop3 110 imap 143 dhcp 67 68 eq equal",
  },
  {
    id: "direction",
    title: "ACL Direction: Inbound and Outbound",
    body: "inbound entering interface outbound leaving direction ip access-group in out perspective",
  },
  {
    id: "process",
    title: "Cisco IOS ACL Configuration Process",
    body: "understand requirement draw topology choose standard extended write rules order create global configuration apply interface verify test save copy running-config startup-config",
  },
  {
    id: "lab1",
    title: "Lab 1 — Standard ACL",
    body: "standard acl block lan a lan b lan c 192.168.10.0 192.168.20.0 192.168.30.0 pc-a pc-b pc-c gigabitethernet 0/1 out ping expected results remove acl",
  },
  {
    id: "lab2",
    title: "Lab 2 — Extended ACL",
    body: "extended acl web server http telnet deny permit icmp named client_web_policy server 192.168.20.10 browser simulation mode",
  },
  {
    id: "lab3",
    title: "Lab 3 — Named Standard ACL",
    body: "named standard acl block_one_pc deny host 192.168.30.25 permit any",
  },
  {
    id: "verify",
    title: "ACL Verification Commands",
    body: "show access-lists show ip access-lists show running-config show ip interface brief show interfaces ping traceroute counters",
  },
  {
    id: "editing",
    title: "Editing, Deleting & Reordering",
    body: "sequence numbers named acl edit no access-list reorder delete replace production",
  },
  {
    id: "troubleshooting",
    title: "Common ACL Mistakes",
    body: "all traffic blocked service does not work wrong port wrong interface wrong direction implicit deny routing arp troubleshoot",
  },
  {
    id: "bestpractices",
    title: "ACL Design Best Practices",
    body: "descriptive names specific before general document purpose test allowed denied backup configuration",
  },
  {
    id: "compare",
    title: "Standard vs Extended Summary",
    body: "comparison table destination protocol port placement closer to source closer to destination",
  },
  {
    id: "questions",
    title: "Review Questions",
    body: "review questions self check quiz practice",
  },
  {
    id: "assessment",
    title: "Practical Assessment",
    body: "assessment practical assignment submission pkt file screenshots marking guide",
  },
  { id: "answers", title: "Suggested Answers", body: "suggested answers q3 q4 q5 q6 q8 implicit deny standard extended" },
  { id: "glossary", title: "Glossary", body: "glossary acl packet interface ipv4 tcp udp icmp wildcard mask port packet tracer" },
  { id: "takeaways", title: "Final Takeaways", body: "final takeaways summary ordered rules first match implicit deny teaching note" },
];

export default function App() {
  const [active, setActive] = useState("outcomes");
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(false);

  /* Apply dark mode class to <html> */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  /* Scroll to top when section changes */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSidebarOpen(false);
  }, [active]);

  /* Keyboard shortcut: "/" focuses search, "Esc" closes */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => document.getElementById("global-search")?.focus(), 30);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    return searchIndex
      .map((item) => {
        const hay = (item.title + " " + item.body).toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (item.title.toLowerCase().includes(t)) score += 5;
          if (hay.includes(t)) score += 2;
        }
        return { item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [query]);

  const idx = sections.findIndex((s) => s.id === active);
  const prev = idx > 0 ? sections[idx - 1] : null;
  const next = idx < sections.length - 1 ? sections[idx + 1] : null;
  const Current = sectionContent[active];
  const current = sections[idx];

  const go = (id: string) => {
    setActive(id);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
      {/* ============================ TOP BAR ============================ */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4 sm:px-6">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Toggle navigation"
          >
            <Icon.Menu className="h-5 w-5" />
          </button>

          <button onClick={() => go("outcomes")} className="flex items-center gap-2.5 text-left">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/25">
              <Icon.Shield className="h-5 w-5 text-white" />
            </span>
            <span className="hidden sm:block">
              <span className="block text-[15px] font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                Access Control Lists
              </span>
              <span className="block text-[11.5px] font-medium leading-tight text-slate-500 dark:text-slate-400">
                Cisco Packet Tracer · Lecture Notes
              </span>
            </span>
          </button>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => {
                setSearchOpen(true);
                setTimeout(() => document.getElementById("global-search")?.focus(), 30);
              }}
              className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[13px] text-slate-400 transition-colors hover:border-violet-300 hover:text-slate-600 sm:flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500 dark:hover:border-violet-600"
            >
              <Icon.Search className="h-4 w-4" />
              <span>Search topics…</span>
              <kbd className="ml-4 rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[10.5px] text-slate-500 dark:border-slate-600">
                /
              </kbd>
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 sm:hidden dark:hover:bg-slate-800"
              aria-label="Search"
            >
              <Icon.Search className="h-5 w-5" />
            </button>
            <button
              onClick={() => setDark((v) => !v)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {dark ? <Icon.Sun className="h-5 w-5" /> : <Icon.Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => window.print()}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label="Print notes"
              title="Print notes"
            >
              <Icon.Print className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* progress bar */}
        <div className="h-[3px] w-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
            style={{ width: `${((idx + 1) / sections.length) * 100}%` }}
          />
        </div>
      </header>

      {/* ============================ LAYOUT ============================ */}
      <div className="mx-auto flex max-w-[1400px]">
        {/* -------------------------- SIDEBAR -------------------------- */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-[290px] overflow-y-auto border-r border-slate-200 bg-white transition-transform lg:sticky lg:top-16 lg:z-0 lg:h-[calc(100vh-4rem)] lg:translate-x-0 lg:bg-transparent dark:border-slate-800 dark:bg-slate-950 lg:dark:bg-transparent",
            sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-slate-200 p-4 lg:hidden dark:border-slate-800">
            <span className="text-[13px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Contents
            </span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close navigation"
            >
              <Icon.X className="h-5 w-5" />
            </button>
          </div>

          <nav className="p-3 lg:p-4">
            {groups.map((g) => (
              <div key={g} className="mb-5">
                <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
                  {g}
                </p>
                <ul className="space-y-0.5">
                  {sections
                    .filter((s) => s.group === g)
                    .map((s) => {
                      const on = s.id === active;
                      return (
                        <li key={s.id}>
                          <button
                            onClick={() => go(s.id)}
                            className={cn(
                              "group flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13.5px] transition-all",
                              on
                                ? "bg-violet-50 font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-200"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100",
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold",
                                on
                                  ? "bg-violet-600 text-white"
                                  : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400",
                              )}
                            >
                              {s.num}
                            </span>
                            <span className="min-w-0 flex-1 truncate">{s.short}</span>
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* --------------------------- MAIN --------------------------- */}
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
          <article className="mx-auto max-w-[860px]">
            <div className="mb-7">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                <span className="rounded-md bg-violet-100 px-2 py-0.5 font-mono font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                  Section {current.num}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold uppercase tracking-wide dark:bg-slate-800 dark:text-slate-400">
                  {current.group}
                </span>
              </div>
              <h1 className="text-[30px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[36px] dark:text-white">
                {current.title}
              </h1>
              <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
            </div>

            <div className="min-h-[50vh]">
              <Current />
            </div>

            {/* ------------------------- NAV FOOTER ------------------------- */}
            <nav className="mt-14 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between dark:border-slate-800">
              {prev ? (
                <button
                  onClick={() => go(prev.id)}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-all hover:border-violet-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-600"
                >
                  <Icon.ArrowLeft className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-violet-500" />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Previous
                    </span>
                    <span className="block truncate text-[14px] font-semibold text-slate-800 dark:text-slate-100">
                      {prev.num}. {prev.short}
                    </span>
                  </span>
                </button>
              ) : (
                <span />
              )}

              {next && (
                <button
                  onClick={() => go(next.id)}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-right transition-all hover:border-violet-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-600"
                >
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">Next</span>
                    <span className="block truncate text-[14px] font-semibold text-slate-800 dark:text-slate-100">
                      {next.num}. {next.short}
                    </span>
                  </span>
                  <Icon.ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-violet-500" />
                </button>
              )}
            </nav>
          </article>
        </main>
      </div>

      {/* ========================== SEARCH OVERLAY ========================== */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-slate-900/60 px-4 pt-[12vh] backdrop-blur-sm">
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-700">
              <Icon.Search className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                id="global-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics, commands, concepts…"
                className="flex-1 bg-transparent py-4 text-[15px] text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setQuery("");
                }}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close search"
              >
                <Icon.X className="h-[18px] w-[18px]" />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto">
              {query.trim() === "" ? (
                <div className="p-4">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                    Jump to a section
                  </p>
                  <div className="grid gap-1 sm:grid-cols-2">
                    {sections.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => go(s.id)}
                        className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13.5px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <span className="font-mono text-[11px] font-bold text-slate-400">{s.num}</span>
                        <span className="truncate">{s.short}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <p className="p-8 text-center text-[14px] text-slate-400">
                  No matches for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="p-2">
                  {results.map(({ item }) => (
                    <li key={item.id}>
                      <button
                        onClick={() => go(item.id)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-violet-50 dark:hover:bg-violet-500/10"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-violet-100 font-mono text-[11px] font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                          {sections.find((s) => s.id === item.id)?.num}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-slate-800 dark:text-slate-100">
                          {item.title}
                        </span>
                        <Icon.ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-[11.5px] text-slate-400 dark:border-slate-700 dark:bg-slate-800/50">
              <span>Press <kbd className="rounded border border-slate-300 px-1 font-mono dark:border-slate-600">Esc</kbd> to close</span>
              <span className="hidden sm:block">
                <kbd className="rounded border border-slate-300 px-1 font-mono dark:border-slate-600">/</kbd> to open search
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ============================ FOOTER ============================ */}
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-2 px-6 text-center">
          <p className="flex items-center gap-2 text-[13.5px] font-semibold text-slate-700 dark:text-slate-200">
            <Icon.Book className="h-4 w-4 text-violet-500" />
            Access Control Lists (ACLs) — Concepts, configuration, verification and practical labs
          </p>
          <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
            Learning-focused · Step-by-step · Classroom and laboratory ready
          </p>
        </div>
      </footer>
    </div>
  );
}
