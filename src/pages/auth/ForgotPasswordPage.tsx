import { useNavigate } from "react-router-dom";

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

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const { phoneNumber, setPhoneNumber, isValid, handleSubmit } = usePhoneForm(
    (phone) => {
      // TODO: اتصال به API فراموشی رمز عبور
      console.log("Forgot password phone:", phone);
    },
  );

  const content = (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
      <AuthHeader className="md:mb-10" onBack={() => navigate(-1)} />

      <AuthTitle title="فراموشی رمز عبور" className="mb-4 text-right" />

      <PhoneField
        id="forgot-password-phone"
        value={phoneNumber}
        onValueChange={setPhoneNumber}
        autoComplete={false}
      />

      <AuthFormFooter showTerms={false} withSpacer>
        <PrimaryButton disabled={!isValid}>ادامه</PrimaryButton>

        <SecondaryLink to="/auth/login" className="hidden md:inline-flex">
          ورود با رمز عبور
        </SecondaryLink>
      </AuthFormFooter>

      <RegisterPrompt />
    </form>
  );

  return (
    <AuthPageShell keyboardViewportHeight>
      <AuthFormLayout
        desktop={content}
        mobile={content}
        desktopId="forget-password-content"
        desktopPadding="px-20"
        mobileVariant="fixed"
      />
    </AuthPageShell>
  );
}
