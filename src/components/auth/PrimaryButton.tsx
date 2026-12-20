import type { ButtonHTMLAttributes, ReactNode } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export default function PrimaryButton({
  children,
  className = "",
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      type="submit"
      {...props}
      className={`relative inline-flex h-12 min-w-12 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-[14px] border border-transparent bg-black p-3 text-sm font-medium text-white outline-none transition-colors hover:bg-[#404040] disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#F5F5F5] disabled:text-[#E5E5E5] md:w-full ${className}`}
    >
      {children}
    </button>
  );
}
