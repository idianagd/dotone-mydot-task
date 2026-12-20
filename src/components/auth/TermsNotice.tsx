import { Link } from "react-router-dom";

export default function TermsNotice({
  action = "ورود",
}: {
  action?: "ورود" | "ثبت نام";
}) {
  return (
    <span dir="rtl" className="block text-sm leading-5 text-neutral-600">
      با {action}، با{" "}
      <Link
        to="/terms"
        className="font-medium text-[#1C39BB] hover:underline"
      >
        شرایط استفاده از خدمات
      </Link>{" "}
      و{" "}
      <Link
        to="/privacy"
        className="font-medium text-[#1C39BB] hover:underline"
      >
        سیاست حفظ حریم خصوصی
      </Link>{" "}
      ما موافقت می‌کنید.
    </span>
  );
}
