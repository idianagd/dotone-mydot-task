import { useState } from "react";

import FormField, { InputShell, inputClassName } from "./FormField";

type PasswordFieldProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  labelClassName?: string;
};

export default function PasswordField({
  id,
  value,
  onChange,
  labelClassName = "hidden px-3 text-sm text-neutral-700 md:block",
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormField
      id={id}
      label="رمز عبور"
      labelClassName={labelClassName}
    >
      <InputShell>
        <input
          id={id}
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="رمز عبور"
          className={inputClassName}
        />

        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="shrink-0 text-neutral-400 transition-colors hover:text-neutral-600"
        >
          {showPassword ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
              <path d="M9.9 5.2A10.7 10.7 0 0112 5c4.5 0 8.3 2.8 10 7-0.7 1.7-1.8 3.1-3.1 4.3M6.2 6.2A11 11 0 012 12c1.7 4.2 5.5 7 10 7 1.2 0 2.3-.2 3.3-.6" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </InputShell>
    </FormField>
  );
}
