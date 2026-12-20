import AuthFormFooter from "../../components/auth/AuthFormFooter";
import AuthFormLayout from "../../components/auth/AuthFormLayout";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthPageShell from "../../components/auth/AuthPageShell";
import AuthTitle from "../../components/auth/AuthTitle";
import PhoneField from "../../components/auth/PhoneField";
import PrimaryButton from "../../components/auth/PrimaryButton";
import RegisterPrompt from "../../components/auth/RegisterPrompt";
import SecondaryLink from "../../components/auth/SecondaryLink";
import usePhoneForm from "../../components/auth/usePhoneForm";

export default function OtpPage() {
  const { phoneNumber, setPhoneNumber, isValid, handleSubmit } = usePhoneForm(
    (phone) => {
      // TODO: Connect OTP API
      console.log({ phone_number: phone });
    },
  );

  const content = (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
      <AuthHeader className="md:mb-10" />

      <AuthTitle
        title="ورود با شماره موبایل"
        description="برای ورود، شماره موبایل خود را وارد کنید تا کد فعالسازی برای شما ارسال شود."
        className="mb-8"
      />

      <PhoneField
        id="phone_number"
        value={phoneNumber}
        onValueChange={setPhoneNumber}
        labelClassName="hidden px-3 text-sm text-neutral-700 md:block"
        showIcon
      />

      <AuthFormFooter withSpacer>
        <PrimaryButton disabled={!isValid}>ادامه</PrimaryButton>

        <SecondaryLink to="/auth/login" className="hidden md:inline-flex">
          ورود با رمز عبور
        </SecondaryLink>

        <SecondaryLink
          to="/auth/login"
          className="border-[#E5E5E5] bg-white hover:border-black active:bg-black active:text-white md:hidden"
        >
          ورود با رمز عبور
        </SecondaryLink>
      </AuthFormFooter>

      <RegisterPrompt className="hidden md:flex" />
    </form>
  );

  return (
    <AuthPageShell keyboardViewportHeight>
      <AuthFormLayout
        desktop={content}
        mobile={content}
        desktopId="login-content"
        mobileId="mobile-otp-content"
      />
    </AuthPageShell>
  );
}
