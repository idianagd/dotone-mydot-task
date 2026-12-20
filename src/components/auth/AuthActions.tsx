import type { ReactNode } from "react";

export default function AuthActions({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mt-4 flex gap-3 md:flex-col ${className}`}>{children}</div>;
}
