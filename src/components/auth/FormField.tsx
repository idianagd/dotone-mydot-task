import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  labelClassName?: string;
  children: ReactNode;
};

export default function FormField({
  id,
  label,
  labelClassName = "px-3 text-sm text-neutral-700",
  children,
}: FormFieldProps) {
  return (
    <div dir="rtl" className="flex w-full flex-col gap-1.5">
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>

      {children}
    </div>
  );
}

export function InputShell({ children }: { children: ReactNode }) {
  return (
    <div
      dir="ltr"
      className="flex h-12 w-full items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-base transition-colors duration-150 focus-within:border-neutral-400"
    >
      {children}
    </div>
  );
}

export const inputClassName =
  "min-w-0 flex-1 border-none bg-transparent text-neutral-800 outline-none placeholder:text-right placeholder:text-neutral-400 disabled:cursor-not-allowed";
