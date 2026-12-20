import { Link } from "react-router-dom";

type BrandLinkProps = {
  className?: string;
  imageClassName?: string;
  titleClassName?: string;
  asTitle?: boolean;
};

export default function BrandLink({
  className = "",
  imageClassName = "w-6 md:w-12",
  titleClassName = "text-sm font-bold text-black md:text-3xl",
  asTitle = false,
}: BrandLinkProps) {
  return (
    <Link
      to="/"
      aria-label="مای دات"
      className={`flex items-center justify-center gap-2 ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
        className={imageClassName}
      />

      {asTitle ? (
        <h1 className={titleClassName}>مای دات</h1>
      ) : (
        <span className={titleClassName}>مای دات</span>
      )}
    </Link>
  );
}
