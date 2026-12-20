import type { ReactNode } from "react";

import BrandLink from "./BrandLink";
import BackButton from "./BackButton";

type AuthHeaderProps = {
  onBack?: () => void;
  className?: string;
  children?: ReactNode;
};

export default function AuthHeader({
  onBack,
  className = "",
  children,
}: AuthHeaderProps) {
  return (
    <header
      className={`relative mb-8 flex h-14 min-h-14 w-full shrink-0 items-center ${className}`}
    >
      {onBack && (
        <div className="flex min-w-0 items-center gap-2.5">
          <BackButton onClick={onBack} />
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 flex justify-center">
        <BrandLink asTitle className="pointer-events-auto" />
      </div>

      <div className="ms-auto flex shrink-0 items-center gap-2">{children}</div>
    </header>
  );
}
