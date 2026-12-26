import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  texture,
  side,
  id,
}: {
  children: ReactNode;
  className?: string;
  texture?: boolean;
  side?: boolean;
  id?: string;
}) {
  return (
    <div id={id} className={`vx-card ${texture ? "vx-texture" : ""} ${side ? "vx-side" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  text,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  text?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="wrap py-16 md:py-24">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h-section">{title}</h2>
      {text && <p className="lead mt-4 max-w-2xl">{text}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function PageHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <header className="page-head">
      <div className="wrap py-12 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h-section">{title}</h1>
        {text && <p className="lead mt-4 max-w-2xl">{text}</p>}
      </div>
    </header>
  );
}
