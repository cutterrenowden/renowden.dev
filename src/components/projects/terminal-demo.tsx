"use client";

import { useEffect, useRef, useState } from "react";

type Entry = {
  id: number;
  cmd?: string;
  out: string;
  isError?: boolean;
};

type SimJob = {
  jobId: number;
  pid: number;
  state: "Running" | "Stopped";
  cmd: string;
};

const HELP_TEXT = [
  "cd [dir]      change current directory",
  "exit          exit the shell",
  "help          show available commands",
  "jobs          list background jobs",
  "fg            bring job to foreground",
  "bg            resume job in background",
  "history       show command history",
].join("\n");

const VFS_FILES: Record<string, string[]> = {
  "~": ["Terminal.c", "README.md", "shell.c"],
  "~/Terminal.c": ["README.md", "shell.c"],
};

function tokenize(input: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  const s = input.trim();
  while (i < s.length) {
    while (i < s.length && /\s/.test(s[i])) i++;
    if (i >= s.length) break;
    const two = s.slice(i, i + 2);
    if (two === "&&" || two === "||") {
      tokens.push(two);
      i += 2;
    } else if (s[i] === "|" || s[i] === ";" || s[i] === "&") {
      tokens.push(s[i]);
      i += 1;
    } else if (s[i] === '"' || s[i] === "'") {
      const q = s[i++];
      const start = i;
      while (i < s.length && s[i] !== q) i++;
      tokens.push(s.slice(start, i));
      if (s[i] === q) i++;
    } else {
      const start = i;
      while (
        i < s.length &&
        !/\s/.test(s[i]) &&
        s[i] !== "|" &&
        s[i] !== ";" &&
        s[i] !== "&" &&
        s[i] !== '"' &&
        s[i] !== "'"
      ) {
        i++;
      }
      tokens.push(s.slice(start, i));
    }
  }
  return tokens;
}

export function TerminalDemo() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState("~");
  const [history, setHistory] = useState<string[]>([]);
  const [jobs, setJobs] = useState<SimJob[]>([]);
  const nextId = useRef(1);
  const nextPid = useRef(4120);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const nextHistory = [...history, trimmed].slice(-10);
    setHistory(nextHistory);

    let localCwd = cwd;
    let localJobs = [...jobs];
    const outputs: string[] = [];
    let isErr = false;

    const evalSingle = (argv: string[], stdinText: string | null, bg: boolean): { code: number; out: string } => {
      if (argv.length === 0) return { code: 0, out: "" };
      const [cmd, ...args] = argv;

      if (cmd === "help") return { code: 0, out: HELP_TEXT };
      if (cmd === "clear") {
        setEntries([]);
        return { code: 0, out: "" };
      }
      if (cmd === "history") {
        return {
          code: 0,
          out: nextHistory.map((line, i) => `${String(i).padStart(2, " ")} ${line}`).join("\n"),
        };
      }
      if (cmd === "pwd") {
        return { code: 0, out: localCwd === "~" ? "/Users/cutter" : `/Users/cutter/${localCwd.slice(2)}` };
      }
      if (cmd === "cd") {
        const target = args[0];
        if (!target || target === "~") {
          localCwd = "~";
          return { code: 0, out: "" };
        }
        if (target === ".." && localCwd !== "~") {
          localCwd = "~";
          return { code: 0, out: "" };
        }
        const candidate = target === "Terminal.c" ? "~/Terminal.c" : target;
        if (VFS_FILES[candidate]) {
          localCwd = candidate;
          return { code: 0, out: "" };
        }
        return { code: 0, out: `cd: no such file or directory: ${target}` };
      }
      if (cmd === "jobs") {
        if (localJobs.length === 0) return { code: 0, out: "" };
        const lines = localJobs.map((j, i) => {
          const mark = i === localJobs.length - 1 ? "+" : i === localJobs.length - 2 ? "-" : "";
          return `[${j.jobId}]${mark.padEnd(4, " ")}   ${j.state.padEnd(7, " ")}   ${j.cmd}`;
        });
        return { code: 0, out: lines.join("\n") };
      }
      if (cmd === "fg") {
        if (localJobs.length === 0) {
          isErr = true;
          return { code: 1, out: "fg: no current job" };
        }
        const last = localJobs[localJobs.length - 1];
        localJobs = localJobs.slice(0, -1);
        return { code: 0, out: `[${last.jobId}]+      Done      ${last.cmd}` };
      }
      if (cmd === "bg") {
        const stoppedIdx = [...localJobs].reverse().findIndex((j) => j.state === "Stopped");
        if (stoppedIdx === -1) {
          isErr = true;
          return { code: 1, out: localJobs.length === 0 ? "bg: no current job" : "bg: no stopped jobs" };
        }
        const idx = localJobs.length - 1 - stoppedIdx;
        localJobs[idx] = { ...localJobs[idx], state: "Running" };
        return { code: 0, out: `[${localJobs[idx].jobId}]+   Continued   ${localJobs[idx].cmd}` };
      }
      if (cmd === "exit") {
        return { code: 0, out: "mini-shell terminated" };
      }

      if (bg) {
        const used = new Set(localJobs.map((j) => j.jobId));
        let jobId = 1;
        while (used.has(jobId)) jobId++;
        const pid = nextPid.current++;
        if (localJobs.length >= 5) localJobs = localJobs.slice(1);
        localJobs.push({ jobId, pid, state: "Running", cmd: argv.join(" ") });
        return { code: 0, out: `[${jobId}] ${pid}` };
      }

      if (cmd === "echo") return { code: 0, out: args.join(" ") };
      if (cmd === "ls") return { code: 0, out: (VFS_FILES[localCwd] ?? []).join("  ") };
      if (cmd === "true") return { code: 0, out: "" };
      if (cmd === "false") return { code: 1, out: "" };
      if (cmd === "wc") {
        const text = stdinText ?? "";
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const lines = text ? text.split("\n").length : 0;
        if (args.includes("-w")) return { code: 0, out: String(words) };
        if (args.includes("-l")) return { code: 0, out: String(lines) };
        return { code: 0, out: `${lines} ${words} ${text.length}` };
      }
      if (cmd === "grep") {
        const needle = args[0] ?? "";
        const text = stdinText ?? "";
        const matches = text.split(/\s+/).filter((w) => w.includes(needle));
        return { code: matches.length ? 0 : 1, out: matches.join("\n") };
      }
      if (cmd === "sleep") {
        return { code: 0, out: `(slept ${args[0] ?? "1"}s)` };
      }

      isErr = true;
      return { code: 127, out: `mini-shell: command not found: ${cmd}` };
    };

    const evalPipeline = (toks: string[], bg: boolean): { code: number; out: string } => {
      const stages: string[][] = [[]];
      for (const t of toks) {
        if (t === "|") stages.push([]);
        else stages[stages.length - 1].push(t);
      }
      if (stages.some((st) => st.length === 0)) {
        isErr = true;
        return { code: 1, out: "mini-shell: no command between pipes" };
      }
      let pipeData: string | null = null;
      let lastCode = 0;
      for (let i = 0; i < stages.length; i++) {
        const res = evalSingle(stages[i], pipeData, bg && stages.length === 1);
        pipeData = res.out;
        lastCode = res.code;
      }
      return { code: lastCode, out: pipeData ?? "" };
    };

    const evalLogic = (toks: string[]): number => {
      let logicPos = -1;
      for (let i = toks.length - 1; i >= 0; i--) {
        if (toks[i] === "&&" || toks[i] === "||") {
          logicPos = i;
          break;
        }
      }
      if (logicPos === -1) {
        const res = evalPipeline(toks, false);
        if (res.out) outputs.push(res.out);
        return res.code;
      }
      if (logicPos === 0 || logicPos === toks.length - 1) {
        isErr = true;
        outputs.push("mini-shell: incomplete logical operator arguments");
        return 1;
      }
      const op = toks[logicPos];
      const leftCode = evalLogic(toks.slice(0, logicPos));
      if (op === "&&") return leftCode === 0 ? evalLogic(toks.slice(logicPos + 1)) : 1;
      return leftCode !== 0 ? evalLogic(toks.slice(logicPos + 1)) : 0;
    };

    const tokens = tokenize(trimmed);
    const segments: string[][] = [[]];
    for (const t of tokens) {
      if (t === ";") segments.push([]);
      else segments[segments.length - 1].push(t);
    }

    for (const seg of segments) {
      if (seg.length === 0) continue;
      if (seg[seg.length - 1] === "&") {
        const res = evalPipeline(seg.slice(0, -1), true);
        if (res.out) outputs.push(res.out);
      } else {
        evalLogic(seg);
      }
    }

    setCwd(localCwd);
    setJobs(localJobs);

    if (trimmed !== "clear") {
      setEntries((prev) => [
        ...prev,
        { id: nextId.current++, cmd: trimmed, out: outputs.join("\n"), isError: isErr },
      ]);
    }
    setInput("");
  }

  return (
    <div className="my-12 overflow-hidden border border-rule bg-[#161614] font-mono text-[13px] leading-[1.65] text-[#ebe9e4]">
      <div
        ref={scrollRef}
        className="h-[260px] space-y-2.5 overflow-y-auto px-5 py-4"
      >
        {entries.map((entry) => (
          <div key={entry.id}>
            {entry.cmd !== undefined && (
              <div>
                <span className="text-[#8e8b82]">mini-shell&gt;</span>{" "}
                <span className="text-white">{entry.cmd}</span>
              </div>
            )}
            {entry.out && (
              <pre
                className={`mt-0.5 whitespace-pre-wrap font-mono ${
                  entry.isError ? "text-[#e38b7d]" : "text-[#d0cdc4]"
                }`}
              >
                {entry.out}
              </pre>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
        }}
        className="flex items-center gap-2 border-t border-white/10 px-5 py-3"
      >
        <span className="shrink-0 text-[#8e8b82]">mini-shell&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help' for a list of commands"
          aria-label="mini-shell command input"
          spellCheck={false}
          autoComplete="off"
          className="w-full bg-transparent text-white placeholder:text-[#66635b] focus:outline-none"
        />
      </form>
    </div>
  );
}
