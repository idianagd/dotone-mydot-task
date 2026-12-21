import { Link } from "react-router-dom";

const pages = [
  {
    title: "ورود با رمز عبور",
    description: "ورود به حساب کاربری با نام کاربری و رمز عبور",
    path: "/auth/login",
  },
  {
    title: "ورود با شماره موبایل",
    description: "دریافت کد تایید از طریق شماره موبایل",
    path: "/auth/otp",
  },
  {
    title: "فراموشی رمز عبور",
    description: "بازیابی رمز عبور حساب کاربری",
    path: "/auth/forgot-password",
  },
  {
    title: "ثبت نام",
    description: "ایجاد حساب کاربری جدید",
    path: "/auth/sign-up",
  },
  {
    title: "ثبت نام (Register)",
    description: "ورود به صفحه ثبت نام با مسیر جایگزین",
    path: "/auth/register",
  },
];

export default function Home() {
  return (
    <main dir="rtl" className="mx-auto max-w-lg px-4 py-10">
      <h1 className="mb-6 text-xl font-bold">My Dot - صفحات پروژه</h1>

      <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
        {pages.map((page) => (
          <li key={page.path}>
            <Link to={page.path} className="block py-3 hover:underline">
              {page.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
