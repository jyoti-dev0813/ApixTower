"use client";

import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-environment";

type MagneticProps = {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  children: ReactNode;
  disabled?: boolean;
};

export function Magnetic({ href, onClick, type = "button", className, children, disabled }: MagneticProps) {
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const move = (event: MouseEvent<HTMLSpanElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.18, y: y * 0.25 });
  };

  const classes = `inline-flex items-center justify-center gap-2 ${className ?? ""}`;

  return (
    <span
      className="inline-flex"
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)`, transition: reduced ? undefined : "transform 180ms ease" }}
      onMouseMove={move}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      {href ? (
        <Link href={href} className={classes}>
          {children}
        </Link>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={classes}>
          {children}
        </button>
      )}
    </span>
  );
}
