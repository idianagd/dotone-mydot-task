import { useState } from "react";

export default function usePhoneForm(onValidSubmit: (phone: string) => void) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const isValid = /^09\d{9}$/.test(phoneNumber);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValid) return;

    onValidSubmit(phoneNumber);
  };

  return { phoneNumber, setPhoneNumber, isValid, handleSubmit };
}
