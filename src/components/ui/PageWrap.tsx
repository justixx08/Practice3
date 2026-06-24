import type { ReactNode } from "react";

interface PageWrapProps {
  children: ReactNode;
  className?: string;
}

export default function PageWrap({ children, className = "" }: PageWrapProps) {
  return (
    <section className={`py-16 sm:py-20 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">{children}</div>
    </section>
  );
}
