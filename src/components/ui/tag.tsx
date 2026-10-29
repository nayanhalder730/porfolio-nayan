import type { ReactNode } from "react";

interface TagProps {
  readonly children: ReactNode;
}

export function Tag({ children }: TagProps) {
  return (
    <li className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] leading-none text-zinc-300">
      {children}
    </li>
  );
}
