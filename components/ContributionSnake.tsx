"use client";

import { useEffect, useMemo, useState } from "react";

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
    <div className="gh-heatwrap">
      <div className="gh-heathead">
        <span className="col-title">提交记录</span>
        <span className="gh-total">过去一年约 {total} 次提交（示意）</span>
      </div>
      <div className="gh-heat" aria-hidden="true">
        {cells.map((l, i) => (
          <span
            key={i}
            className={`gh-cell ${
              i === headIndex ? "snake-head" : snakeSet.has(i) ? "snake" : `l${l}`
            }`}
          />
        ))}
      </div>
      <div className="gh-heatlegend">
        <span>少</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`gh-cell l${l}`} />
        ))}
        <span>多</span>
      </div>
    </div>
  );
}
