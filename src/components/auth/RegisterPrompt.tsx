import { Link } from "react-router-dom";

export default function RegisterPrompt({ className = "" }: { className?: string }) {
  return (
    <div
      dir="rtl"
      className={`mt-8 flex justify-center gap-1 text-sm ${className}`}
    >
      <span className="text-[#737373]">
        تازه با خانواده مای‌دات آشنا شدید؟
      </span>

      <Link to="/auth/register" className="font-medium text-[#1C39BB]">
        ثبت نام
      </Link>
    </div>
  );
}
