import { useState } from "react";
import { Link } from "react-router-dom";

import AuthFormLayout from "../../components/auth/AuthFormLayout";
import AuthFormFooter from "../../components/auth/AuthFormFooter";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthPageShell from "../../components/auth/AuthPageShell";
import AuthTitle from "../../components/auth/AuthTitle";
import FormField, { InputShell, inputClassName } from "../../components/auth/FormField";
import PasswordField from "../../components/auth/PasswordField";
import PrimaryButton from "../../components/auth/PrimaryButton";
import RegisterPrompt from "../../components/auth/RegisterPrompt";
import SecondaryLink from "../../components/auth/SecondaryLink";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const isValid = identifier.trim().length > 0 && password.length > 0;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isValid) return;

    // TODO: Connect login API
    console.log({ identifier, password });
  };

  const content = (
    <>
      <AuthHeader className="hidden h-14 items-center justify-center lg:mb-10 lg:flex" />

      <AuthTitle
        title="ورود با رمز عبور"
        description="برای ورود به حساب کاربری خود اطلاعات زیر را وارد کنید."
        className="mb-6 md:hidden"
        titleClassName="mb-2 text-lg font-bold text-neutral-900"
      />

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="mb-4">
          <FormField
            id="identifier"
            label="نام‌کاربری، ایمیل یا شماره موبایل خود را وارد کنید"
            labelClassName="hidden px-3 text-sm text-neutral-700 md:block"
          >
            <InputShell>
              <input
                id="identifier"
                name="identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="شماره موبایل، ایمیل یا نام‌کاربری"
                className={`${inputClassName} placeholder:text-right`}
              />
            </InputShell>
          </FormField>
        </div>

        <div className="mb-4">
          <PasswordField
            id="password"
            value={password}
            onChange={setPassword}
          />
        </div>

        <Link to="/auth/forgot-password" className="text-sm text-[#1C39BB]">
          فراموشی رمز عبور
        </Link>

        <AuthFormFooter actionsClassName="flex-col">
          <div className="flex gap-3">
            <PrimaryButton disabled={!isValid}>ورود</PrimaryButton>

            <Link
              to="/auth/register"
              className="inline-flex h-12 flex-1 items-center justify-center rounded-[14px] bg-[#F5F5F5] p-3 text-sm font-medium text-black md:hidden"
            >
              ثبت نام
            </Link>
          </div>

          <SecondaryLink
            to="/auth/otp"
            className="hidden bg-[#F5F5F5] hover:border-black md:inline-flex"
          >
            ورود با کد تأیید
          </SecondaryLink>

          <SecondaryLink
            to="/auth/otp"
            className="bg-[#F5F5F5] md:hidden"
          >
            ورود با کد تأیید
          </SecondaryLink>
        </AuthFormFooter>
      </form>

      <RegisterPrompt className="hidden md:flex" />
    </>
  );

  return (
    <AuthPageShell>
      <AuthFormLayout
        desktop={content}
        mobile={content}
        desktopId="login-content"
        desktopInnerClassName="max-w-xl"
        withMinHeight={false}
      />
    </AuthPageShell>
  );
}
