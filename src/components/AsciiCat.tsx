"use client";

import { useEffect, useState } from "react";

const EYES_OPEN = "o.o";
const EYES_BLINK = "-.-";
const TAIL_SWEEP = [0, 1, 2, 3, 4, 3, 2, 1];

function frameAt(tick: number) {
  const tailPos = TAIL_SWEEP[tick % TAIL_SWEEP.length];
  const blink = tick % 9 === 0;
  const eyes = blink ? EYES_BLINK : EYES_OPEN;
  const tail = " ".repeat(tailPos) + "~";

  return ["  /\\_/\\", ` ( ${eyes} )${tail}`, "  > ^ < "].join("\n");
}

export default function AsciiCat() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 350);
    return () => clearInterval(id);
  }, []);

  return (
    <pre
      className="mx-auto inline-block select-none text-left leading-[1.2] text-accent/70"
      style={{ fontSize: "13px" }}
      aria-hidden="true"
    >
      {frameAt(tick)}
    </pre>
  );
}
