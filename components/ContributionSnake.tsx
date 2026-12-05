"use client";

import { useEffect, useMemo, useState } from "react";

const levelClass = [
  "bg-line",
  "bg-[#0e4429]",
  "bg-[#006d32]",
  "bg-[#26a641]",
  "bg-[#39d353]",
] as const;

const cellBase = "inline-block size-[18px] rounded-[3px] transition-colors duration-100";

export default function ContributionSnake({
  cells,
  total,
}: {
  cells: number[];
  total: number;
}) {
  const weeks = Math.ceil(cells.length / 7);

  const path = useMemo(() => {
    const p: number[] = [];
    for (let c = 0; c < weeks; c++) {
      if (c % 2 === 0) {
        for (let r = 0; r < 7; r++) p.push(c * 7 + r);
      } else {
        for (let r = 6; r >= 0; r--) p.push(c * 7 + r);
      }
    }
    return p;
  }, [weeks]);

  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((t) => t + 1), 110);
    return () => clearInterval(id);
  }, []);

  const headPos = tick % path.length;
  const headIndex = path[headPos];

  const snakeSet = useMemo(() => {
    const len = 12;
    const s = new Set<number>();
    for (let k = 0; k < len; k++) {
      s.add(path[(headPos - k + path.length) % path.length]);
    }
    return s;
  }, [headPos, path]);

  return (
    <div className="mt-[34px] overflow-x-auto">
      <div className="mb-3.5 flex items-baseline justify-between gap-3">
        <span className="text-[13px] tracking-[0.02em] text-muted">提交记录</span>
        <span className="text-xs text-faint">
          过去一年约 {total} 次提交（示意）
        </span>
      </div>
      <div
        className="grid w-max grid-flow-col grid-rows-7 auto-cols-[18px] gap-0.5"
        aria-hidden="true"
      >
        {cells.map((l, i) => (
          <span
            key={i}
            className={`${cellBase} ${
              i === headIndex
                ? "bg-[#e9d5ff] shadow-[0_0_9px_rgba(233,213,255,0.95)]"
                : snakeSet.has(i)
                  ? "bg-[#a855f7] shadow-[0_0_6px_rgba(168,85,247,0.7)]"
                  : levelClass[l]
            }`}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1 text-[11px] text-faint">
        <span>少</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`inline-block size-3 rounded-[3px] ${levelClass[l]}`} />
        ))}
        <span>多</span>
      </div>
    </div>
  );
}
