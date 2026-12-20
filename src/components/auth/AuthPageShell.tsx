import type { ReactNode } from "react";

import AuthSlider from "./AuthSlider";
import LanguageSelector from "./LanguageSelector";

type AuthPageShellProps = {
  children: ReactNode;
  keyboardViewportHeight?: boolean;
};

export default function AuthPageShell({
  children,
  keyboardViewportHeight = false,
}: AuthPageShellProps) {
  return (
    <main className="min-h-dvh bg-white">
      <div
        className={`container relative flex h-dvh w-full overflow-hidden max-lg:bg-black ${
          keyboardViewportHeight ? "keyboard-viewport-height" : ""
        }`}
      >
        <LanguageSelector />
        <AuthSlider />
        {children}
      </div>
    </main>
  );
}
