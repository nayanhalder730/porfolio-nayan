import type { ReactNode } from "react";

interface TagProps {
  readonly children: ReactNode;
}

export function Tag({ children }: TagProps) {
  return (
    <li className="inline-flex items-center rounded-full border border-line-strong bg-glass px-2.5 py-1 font-mono text-[11px] leading-none text-muted">
      {children}
    </li>
  );
}
