import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type SecondaryLinkProps = {
  to: string;
  children: ReactNode;
  className?: string;
};

export default function SecondaryLink({
  to,
  children,
  className = "",
}: SecondaryLinkProps) {
  return (
    <Link
      to={to}
      className={`relative inline-flex h-12 min-w-12 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-[14px] border border-transparent p-3 text-sm font-medium text-black outline-none transition-colors hover:border-black active:opacity-50 md:w-full ${className}`}
    >
      {children}
    </Link>
  );
}
