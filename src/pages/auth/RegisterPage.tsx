import { useNavigate } from "react-router-dom";

import AuthFormFooter from "../../components/auth/AuthFormFooter";
import AuthFormLayout from "../../components/auth/AuthFormLayout";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthPageShell from "../../components/auth/AuthPageShell";
import AuthTitle from "../../components/auth/AuthTitle";
import PhoneField from "../../components/auth/PhoneField";
import PrimaryButton from "../../components/auth/PrimaryButton";
import SecondaryLink from "../../components/auth/SecondaryLink";
import usePhoneForm from "../../components/auth/usePhoneForm";

export default function RegisterPage() {
  const navigate = useNavigate();

  const { phoneNumber, setPhoneNumber, isValid, handleSubmit } = usePhoneForm(
    (phone) => {
      // TODO: Connect registration API
      console.log({ phone_number: phone });
    },
  );

  const content = (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
      <AuthHeader className="md:mb-10" onBack={() => navigate(-1)} />

      <AuthTitle title="ثبت نام" className="mb-4 text-right" />

      <PhoneField
        id="register-phone-number"
        value={phoneNumber}
        onValueChange={setPhoneNumber}
      />

      <AuthFormFooter action="ثبت نام" withSpacer>
        <PrimaryButton disabled={!isValid}>ادامه</PrimaryButton>

        <SecondaryLink to="/auth/login" className="hidden md:inline-flex">
          ورود با رمز عبور
        </SecondaryLink>
      </AuthFormFooter>
    </form>
  );

  return (
    <AuthPageShell keyboardViewportHeight>
      <AuthFormLayout
        desktop={content}
        mobile={content}
        desktopId="register-content"
        mobileId="mobile-register-content"
      />
    </AuthPageShell>
  );
}
