import { useMemo, useState } from "react";
import { cn } from "@/utils/cn";
import { Icon } from "./ui";

/* ======================= WILDCARD MASK CALCULATOR ======================= */
export function WildcardLab() {
  const [subnet, setSubnet] = useState("255.255.255.0");

  const result = useMemo(() => {
    const octets = subnet.trim().split(".");
    if (octets.length !== 4 || octets.some((o) => !/^\d{1,3}$/.test(o) || Number(o) > 255)) {
      return null;
    }
    const nums = octets.map(Number);
    const wild = nums.map((o) => 255 - o);
    const wildStr = wild.join(".");
    const bits = nums.reduce((acc, o) => acc + o.toString(2).padStart(8, "0"), "");
    const hostBits = bits.split("").filter((b) => b === "0").length;
    const total = 2 ** hostBits;
    const usable = total > 2 ? total - 2 : total;
    const prefix = bits.split("").findIndex((b) => b === "1");
    const ones = bits.split("").filter((b) => b === "1").length;
    const prefixLen = prefix === -1 ? 0 : ones === 0 ? 0 : bits.indexOf("0") === -1 ? 32 : bits.indexOf("0");
    return { wildStr, total, usable, hostBits, prefixLen: prefixLen || ones };
  }, [subnet]);

  const presets = [
    { s: "255.255.255.0", label: "/24", note: "256 addr" },
    { s: "255.255.255.192", label: "/26", note: "64 addr" },
    { s: "255.255.255.248", label: "/29", note: "8 addr" },
    { s: "255.255.255.252", label: "/30", note: "4 addr" },
    { s: "255.255.0.0", label: "/16", note: "65,536 addr" },
  ];

  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 dark:border-slate-700/60 dark:from-slate-800/60 dark:to-slate-900/40">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
          <Icon.Target className="h-[18px] w-[18px]" />
        </span>
        <div>
          <h4 className="text-[15px] font-bold text-slate-900 dark:text-white">Wildcard Mask Calculator</h4>
          <p className="text-[13px] text-slate-500 dark:text-slate-400">Enter a subnet mask to derive the ACL wildcard mask.</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="text-[13px] font-medium text-slate-600 dark:text-slate-300">Subnet mask</label>
        <input
          value={subnet}
          onChange={(e) => setSubnet(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-[14px] text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        />
        <span className="text-slate-400">→</span>
        {result ? (
          <code className="rounded-lg bg-violet-100 px-2.5 py-1.5 font-mono text-[14px] font-semibold text-violet-800 dark:bg-violet-500/20 dark:text-violet-200">
            {result.wildStr}
          </code>
        ) : (
          <span className="text-[13px] text-rose-500">Invalid mask</span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.s}
            onClick={() => setSubnet(p.s)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors",
              subnet === p.s
                ? "border-violet-500 bg-violet-500 text-white"
                : "border-slate-300 bg-white text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300",
            )}
          >
            {p.label} <span className="opacity-70">· {p.note}</span>
          </button>
        ))}
      </div>

      {result && (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Metric label="Network prefix" value={`/${result.prefixLen}`} />
          <Metric label="Total addresses" value={result.total.toLocaleString()} />
          <Metric label="Usable hosts" value={result.usable.toLocaleString()} />
        </div>
      )}

      {result && (
        <div className="mt-5 space-y-2">
          <BitRow label="Address bits" mask={subnet} invert={false} />
          <BitRow label="Wildcard bits" mask={result.wildStr} invert />
        </div>
      )}
    </div>
  );
}

function BitRow({ label, mask, invert }: { label: string; mask: string; invert?: boolean }) {
  const octets = mask.split(".");
  const raw = octets.map((o) => (Number(o) & 255).toString(2).padStart(8, "0")).join("");
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg bg-white/70 p-3 dark:bg-slate-900/50">
      <span className="w-24 shrink-0 text-[12px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</span>
      <div className="flex flex-wrap gap-[3px]">
        {raw.split("").map((b, i) => {
          const isWildcard = invert ? b === "1" : b === "0";
          return (
            <span
              key={i}
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded font-mono text-[11px] font-bold",
                isWildcard
                  ? "bg-violet-500 text-white"
                  : "bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300",
              )}
              title={isWildcard ? "ignored bit" : "must match exactly"}
            >
              {b}
            </span>
          );
        })}
      </div>
      <span className="text-[12px] text-slate-500 dark:text-slate-400">
        {invert ? "1 = ignore this bit" : "0 = must match exactly"}
      </span>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700/60 dark:bg-slate-900/50">
      <p className="text-[11.5px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 font-mono text-[17px] font-bold text-slate-900 dark:text-white">{value}</p>
    </div>
  );
}

/* ======================= ACL PACKET SIMULATOR ======================= */
type Rule = { action: "permit" | "deny"; src: string; srcW: string; note: string };

const demoRules: Rule[] = [
  { action: "deny", src: "192.168.10.0", srcW: "0.0.0.255", note: "Block LAN A" },
  { action: "permit", src: "192.168.30.0", srcW: "0.0.0.255", note: "Allow LAN C" },
  { action: "permit", src: "0.0.0.0", srcW: "255.255.255.255", note: "permit any" },
];

function ipToInt(ip: string) {
  return ip.split(".").reduce((acc, o) => (acc << 8) + Number(o), 0) >>> 0;
}
function matches(src: string, wildcard: string, addr: string) {
  const a = ipToInt(addr);
  const w = ipToInt(wildcard);
  return (a & ~w) === (ipToInt(src) & ~w);
}

export function AclSimulator() {
  const [srcIp, setSrcIp] = useState("192.168.10.55");
  const [rules, setRules] = useState<Rule[]>(demoRules);

  const trace = useMemo(() => {
    const steps = rules.map((r, i) => {
      const hit = matches(r.src, r.srcW, srcIp);
      return { ...r, index: i + 1, hit };
    });
    const firstHit = steps.find((s) => s.hit);
    return { steps, firstHit, result: firstHit ? firstHit.action : "deny" };
  }, [rules, srcIp]);

  const quickPicks = ["192.168.10.55", "192.168.30.7", "192.168.20.1", "8.8.8.8"];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700/60 dark:bg-slate-900/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-700/60 dark:bg-slate-800/50">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
            <Icon.List className="h-[18px] w-[18px]" />
          </span>
          <div>
            <h4 className="text-[15px] font-bold text-slate-900 dark:text-white">ACL Evaluation Simulator</h4>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">Step through the list exactly as a router does.</p>
          </div>
        </div>
        <div
          className={cn(
            "rounded-lg px-3 py-1.5 text-[13px] font-bold uppercase tracking-wide",
            trace.result === "permit"
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
              : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
          )}
        >
          Result: {trace.result}
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-[13px] font-medium text-slate-600 dark:text-slate-300">Source IP of packet</label>
          <input
            value={srcIp}
            onChange={(e) => setSrcIp(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-[14px] text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          />
          <div className="flex flex-wrap gap-1.5">
            {quickPicks.map((p) => (
              <button
                key={p}
                onClick={() => setSrcIp(p)}
                className="rounded-md border border-slate-300 px-2 py-1 font-mono text-[11.5px] text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-slate-600 dark:text-slate-300"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            ACL 10 — standard, evaluated top to bottom
          </p>
          {trace.steps.map((s, i) => {
            const reached = s.hit || trace.steps.slice(0, i).every((x) => !x.hit);
            const stopped = !reached;
            return (
              <div
                key={i}
                className={cn(
                  "flex flex-wrap items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-all",
                  s.hit && s.action === "permit" && "border-emerald-400 bg-emerald-50 dark:border-emerald-500/50 dark:bg-emerald-500/10",
                  s.hit && s.action === "deny" && "border-rose-400 bg-rose-50 dark:border-rose-500/50 dark:bg-rose-500/10",
                  stopped && "border-slate-200 opacity-45 dark:border-slate-700",
                )}
              >
                <span className="w-6 shrink-0 font-mono text-[12px] font-bold text-slate-400">{s.index}</span>
                <code className="font-mono text-[13px] text-slate-800 dark:text-slate-100">
                  {s.action} {s.src} {s.srcW}
                </code>
                <span className="text-[12px] text-slate-500 dark:text-slate-400">{s.note}</span>
                <span className="ml-auto">
                  {s.hit ? (
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-bold uppercase text-white dark:bg-white dark:text-slate-900">
                      first match
                    </span>
                  ) : stopped ? (
                    <span className="text-[11.5px] text-slate-400">not reached</span>
                  ) : (
                    <span className="text-[11.5px] text-slate-400">no match</span>
                  )}
                </span>
              </div>
            );
          })}
          <div
            className={cn(
              "flex items-center gap-3 rounded-xl border border-dashed px-3.5 py-2.5",
              trace.firstHit
                ? "border-slate-300 text-slate-500 dark:border-slate-600"
                : "border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-500/60 dark:bg-rose-500/10 dark:text-rose-300",
            )}
          >
            <span className="w-6 shrink-0 font-mono text-[12px] font-bold">∞</span>
            <code className="font-mono text-[13px]">implicit deny any</code>
            <span className="ml-auto text-[11.5px]">
              {trace.firstHit ? "never evaluated" : "THIS is what dropped the packet"}
            </span>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/50">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Edit the ACL (add, remove, reorder)
          </p>
          <div className="space-y-1.5">
            {rules.map((r, i) => (
              <div key={i} className="flex flex-wrap items-center gap-2">
                <select
                  value={r.action}
                  onChange={(e) =>
                    setRules(rules.map((x, xi) => (xi === i ? { ...x, action: e.target.value as Rule["action"] } : x)))
                  }
                  className={cn(
                    "rounded-md border px-2 py-1 font-mono text-[12px] font-bold",
                    r.action === "permit"
                      ? "border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
                  )}
                >
                  <option value="permit">permit</option>
                  <option value="deny">deny</option>
                </select>
                <input
                  value={r.src}
                  onChange={(e) => setRules(rules.map((x, xi) => (xi === i ? { ...x, src: e.target.value } : x)))}
                  className="w-32 rounded-md border border-slate-300 px-2 py-1 font-mono text-[12px] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                />
                <input
                  value={r.srcW}
                  onChange={(e) => setRules(rules.map((x, xi) => (xi === i ? { ...x, srcW: e.target.value } : x)))}
                  className="w-32 rounded-md border border-slate-300 px-2 py-1 font-mono text-[12px] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                />
                <button
                  onClick={() => setRules(rules.filter((_, xi) => xi !== i))}
                  className="rounded-md p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                  title="Remove line"
                >
                  <Icon.X className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (i === 0) return;
                    const copy = [...rules];
                    [copy[i - 1], copy[i]] = [copy[i], copy[i - 1]];
                    setRules(copy);
                  }}
                  className="rounded-md p-1 text-slate-400 hover:bg-violet-50 hover:text-violet-600 dark:hover:bg-violet-500/10"
                  title="Move up"
                >
                  <Icon.Chevron className="h-3.5 w-3.5 -rotate-90" />
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => setRules([...rules, { action: "deny", src: "192.168.20.0", srcW: "0.0.0.255", note: "new rule" }])}
            className="mt-3 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-[12.5px] font-medium text-slate-500 hover:border-violet-400 hover:text-violet-700 dark:border-slate-600"
          >
            + Add line
          </button>
        </div>
      </div>
    </div>
  );
}

/* ======================= TOPOLOGY DIAGRAMS ======================= */
export function Lab1Topology() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900/50">
      <h4 className="mb-4 flex items-center gap-2 text-[15px] font-bold text-slate-900 dark:text-white">
        <Icon.Target className="h-[18px] w-[18px] text-violet-500" />
        Lab 1 topology — three LANs, one router
      </h4>
      <svg viewBox="0 0 760 380" className="h-auto w-full" role="img" aria-label="Lab 1 topology diagram">
        <defs>
          <linearGradient id="rtr" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>

        {/* links */}
        <line x1="380" y1="190" x2="130" y2="80" stroke="#94a3b8" strokeWidth="2" />
        <line x1="380" y1="190" x2="630" y2="80" stroke="#94a3b8" strokeWidth="2" />
        <line x1="380" y1="190" x2="380" y2="320" stroke="#94a3b8" strokeWidth="2" />

        {/* LAN A */}
        <rect x="30" y="40" width="200" height="82" rx="12" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="45" y="63" fontSize="13" fontWeight="700" fill="#0f172a">LAN A — 192.168.10.0/24</text>
        <rect x="45" y="74" width="80" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="85" y="96" fontSize="12" fill="#334155" textAnchor="middle">PC-A</text>
        <rect x="140" y="74" width="75" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="177" y="96" fontSize="12" fill="#334155" textAnchor="middle">SW-A</text>

        {/* LAN B */}
        <rect x="530" y="40" width="200" height="82" rx="12" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="545" y="63" fontSize="13" fontWeight="700" fill="#0f172a">LAN B — 192.168.20.0/24</text>
        <rect x="545" y="74" width="80" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="585" y="96" fontSize="12" fill="#334155" textAnchor="middle">PC-B</text>
        <rect x="640" y="74" width="75" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="677" y="96" fontSize="12" fill="#334155" textAnchor="middle">SW-B</text>

        {/* LAN C */}
        <rect x="280" y="286" width="200" height="82" rx="12" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="295" y="309" fontSize="13" fontWeight="700" fill="#0f172a">LAN C — 192.168.30.0/24</text>
        <rect x="295" y="320" width="80" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="335" y="342" fontSize="12" fill="#334155" textAnchor="middle">PC-C</text>
        <rect x="390" y="320" width="75" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="427" y="342" fontSize="12" fill="#334155" textAnchor="middle">SW-C</text>

        {/* Router */}
        <rect x="300" y="145" width="160" height="92" rx="14" fill="url(#rtr)" />
        <text x="380" y="185" fontSize="15" fontWeight="700" fill="#fff" textAnchor="middle">R1</text>
        <text x="380" y="205" fontSize="11.5" fill="#ddd6fe" textAnchor="middle">Router</text>

        {/* interface labels */}
        <text x="235" y="120" fontSize="11" fill="#7c3aed" fontWeight="600">G0/0</text>
        <text x="505" y="120" fontSize="11" fill="#7c3aed" fontWeight="600">G0/1</text>
        <text x="392" y="262" fontSize="11" fill="#7c3aed" fontWeight="600">G0/2</text>

        {/* ACL badge on G0/1 */}
        <g>
          <rect x="596" y="150" width="140" height="52" rx="10" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.5" />
          <text x="666" y="170" fontSize="12" fontWeight="700" fill="#b91c1c" textAnchor="middle">ACL 10 out</text>
          <text x="666" y="188" fontSize="10.5" fill="#b91c1c" textAnchor="middle">deny 192.168.10.0</text>
        </g>
        <path d="M 566 175 Q 580 175 592 176" stroke="#ef4444" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />

        {/* block marker */}
        <g>
          <circle cx="380" cy="252" r="11" fill="#ef4444" />
          <path d="M 375 247 L 385 257 M 385 247 L 375 257" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <text x="398" y="257" fontSize="11.5" fontWeight="600" fill="#b91c1c">LAN A → LAN B blocked</text>
      </svg>
    </div>
  );
}

export function Lab2Topology() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900/50">
      <h4 className="mb-4 flex items-center gap-2 text-[15px] font-bold text-slate-900 dark:text-white">
        <Icon.Target className="h-[18px] w-[18px] text-violet-500" />
        Lab 2 topology — client LAN and server LAN
      </h4>
      <svg viewBox="0 0 760 330" className="h-auto w-full" role="img" aria-label="Lab 2 topology diagram">
        <defs>
          <linearGradient id="rtr2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
        <line x1="380" y1="165" x2="140" y2="120" stroke="#94a3b8" strokeWidth="2" />
        <line x1="380" y1="165" x2="620" y2="120" stroke="#94a3b8" strokeWidth="2" />

        <rect x="30" y="80" width="210" height="82" rx="12" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="45" y="103" fontSize="13" fontWeight="700" fill="#0f172a">LAN A — 192.168.10.0/24</text>
        <rect x="45" y="114" width="80" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="85" y="136" fontSize="12" fill="#334155" textAnchor="middle">Client PC</text>
        <rect x="140" y="114" width="85" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="182" y="136" fontSize="12" fill="#334155" textAnchor="middle">SW-A</text>

        <rect x="520" y="80" width="210" height="82" rx="12" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="535" y="103" fontSize="13" fontWeight="700" fill="#0f172a">LAN B — 192.168.20.0/24</text>
        <rect x="535" y="114" width="95" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="582" y="136" fontSize="12" fill="#334155" textAnchor="middle">Server</text>
        <rect x="645" y="114" width="70" height="34" rx="7" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="680" y="136" fontSize="12" fill="#334155" textAnchor="middle">SW-B</text>

        <rect x="300" y="120" width="160" height="92" rx="14" fill="url(#rtr2)" />
        <text x="380" y="160" fontSize="15" fontWeight="700" fill="#fff" textAnchor="middle">R1</text>
        <text x="380" y="180" fontSize="11.5" fill="#ddd6fe" textAnchor="middle">Router</text>

        <text x="240" y="118" fontSize="11" fill="#7c3aed" fontWeight="600">G0/0</text>
        <text x="500" y="118" fontSize="11" fill="#7c3aed" fontWeight="600">G0/1</text>

        <g>
          <rect x="58" y="212" width="200" height="92" rx="10" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.5" />
          <text x="158" y="233" fontSize="12.5" fontWeight="700" fill="#6d28d9" textAnchor="middle">ACL CLIENT_WEB_POLICY</text>
          <text x="158" y="251" fontSize="11" fill="#5b21b6" textAnchor="middle">applied: ip access-group … in</text>
          <text x="158" y="268" fontSize="11" fill="#5b21b6" textAnchor="middle">permit tcp … eq 80 (HTTP)</text>
          <text x="158" y="285" fontSize="11" fill="#b91c1c" textAnchor="middle">deny tcp … eq 23 (Telnet)</text>
        </g>
        <path d="M 130 210 Q 200 190 268 175" stroke="#8b5cf6" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />

        <g>
          <rect x="470" y="212" width="230" height="92" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          <text x="585" y="233" fontSize="12.5" fontWeight="700" fill="#047857" textAnchor="middle">Expected results</text>
          <text x="585" y="251" fontSize="11" fill="#065f46" textAnchor="middle">Browser → 192.168.20.10 → loads ✓</text>
          <text x="585" y="268" fontSize="11" fill="#065f46" textAnchor="middle">Ping 192.168.20.10 → succeeds ✓</text>
          <text x="585" y="285" fontSize="11" fill="#b91c1c" textAnchor="middle">Telnet 192.168.20.10 → denied ✗</text>
        </g>
      </svg>
    </div>
  );
}

/* ======================= DIRECTION VISUAL ======================= */
export function DirectionVisual() {
  return (
    <div className="my-6 grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-md bg-sky-600 px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-white">in</span>
          <h4 className="text-[15px] font-bold text-slate-900 dark:text-white">Inbound</h4>
        </div>
        <svg viewBox="0 0 320 110" className="mb-3 h-auto w-full">
          <rect x="4" y="30" width="70" height="50" rx="9" fill="#fff" stroke="#cbd5e1" />
          <text x="39" y="60" fontSize="12" fill="#334155" textAnchor="middle">LAN</text>
          <rect x="240" y="30" width="70" height="50" rx="9" fill="#7c3aed" />
          <text x="275" y="60" fontSize="12" fill="#fff" textAnchor="middle" fontWeight="600">Router</text>
          <line x1="78" y1="55" x2="236" y2="55" stroke="#0284c7" strokeWidth="2.5" />
          <path d="M 236 55 l -11 -6 l 0 12 z" fill="#0284c7" />
          <circle cx="196" cy="55" r="12" fill="#fff" stroke="#0284c7" strokeWidth="2" />
          <text x="196" y="59" fontSize="11" fontWeight="700" fill="#0284c7" textAnchor="middle">ACL</text>
          <text x="160" y="95" fontSize="10.5" fill="#0369a1" textAnchor="middle">checked as it ENTERS the interface</text>
        </svg>
        <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
          The packet is checked as it <strong>enters</strong> the router through that interface. Ask: "is this traffic allowed to enter the router from this network?"
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-md bg-amber-600 px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-white">out</span>
          <h4 className="text-[15px] font-bold text-slate-900 dark:text-white">Outbound</h4>
        </div>
        <svg viewBox="0 0 320 110" className="mb-3 h-auto w-full">
          <rect x="4" y="30" width="70" height="50" rx="9" fill="#7c3aed" />
          <text x="39" y="60" fontSize="12" fill="#fff" textAnchor="middle" fontWeight="600">Router</text>
          <rect x="240" y="30" width="70" height="50" rx="9" fill="#fff" stroke="#cbd5e1" />
          <text x="275" y="60" fontSize="12" fill="#334155" textAnchor="middle">LAN</text>
          <line x1="78" y1="55" x2="236" y2="55" stroke="#d97706" strokeWidth="2.5" />
          <path d="M 236 55 l -11 -6 l 0 12 z" fill="#d97706" />
          <circle cx="124" cy="55" r="12" fill="#fff" stroke="#d97706" strokeWidth="2" />
          <text x="124" y="59" fontSize="11" fontWeight="700" fill="#d97706" textAnchor="middle">ACL</text>
          <text x="160" y="95" fontSize="10.5" fill="#b45309" textAnchor="middle">checked BEFORE it LEAVES the interface</text>
        </svg>
        <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
          The packet is checked <strong>before it leaves</strong> the router through that interface. Ask: "is this traffic allowed to leave the router toward this network?"
        </p>
      </div>
    </div>
  );
}
