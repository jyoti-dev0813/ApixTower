import type { ReactNode } from "react";

export function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function PageIntro({
  index,
  kicker,
  title,
  lede,
}: {
  index: string;
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-white/10 pb-10">
      <p className="kicker">
        {index}  {kicker}
      </p>
      <h1 className="display mt-5 max-w-4xl text-5xl text-paper md:text-7xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg">{lede}</p>
    </header>
  );
}

export function Disclaimer({ children }: { children: string }) {
  return <p className="text-xs leading-relaxed text-mist">{children}</p>;
}
