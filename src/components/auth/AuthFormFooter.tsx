import type { ReactNode } from "react";

import AuthActions from "./AuthActions";
import TermsNotice from "./TermsNotice";

type AuthFormFooterProps = {
  children: ReactNode;
  action?: "ورود" | "ثبت نام";
  showTerms?: boolean;
  withSpacer?: boolean;
  actionsClassName?: string;
};

export default function AuthFormFooter({
  children,
  action = "ورود",
  showTerms = true,
  withSpacer = false,
  actionsClassName = "",
}: AuthFormFooterProps) {
  return (
    <div className="mt-auto">
      {withSpacer && <div className="mt-6 h-5 w-full" />}

      {showTerms && <TermsNotice action={action} />}

      <AuthActions className={actionsClassName}>{children}</AuthActions>
    </div>
  );
}
