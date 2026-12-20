export default function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="بازگشت"
      className="inline-flex size-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-[14px] border border-[#E5E5E5] bg-white p-0 text-black outline-none transition-colors hover:border-black active:bg-[#F5F5F5] active:text-black"
    >
      <svg
        className="rotate-180"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M9.57 5.93L3.5 12l6.07 6.07M20.5 12H3.67"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
