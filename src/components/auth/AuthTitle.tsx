import type { ReactNode } from "react";

type AuthTitleProps = {
  title: string;
  description?: ReactNode;
  className?: string;
  titleClassName?: string;
};

export default function AuthTitle({
  title,
  description,
  className = "",
  titleClassName = "text-xl font-bold text-neutral-900",
}: AuthTitleProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <h1 className={titleClassName}>{title}</h1>

      {description && (
        <p className="text-sm leading-6 text-neutral-800">{description}</p>
      )}
    </div>
  );
}
