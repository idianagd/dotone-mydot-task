import type { ReactNode } from "react";

type AuthFormLayoutProps = {
  desktop: ReactNode;
  mobile: ReactNode;
  desktopId?: string;
  mobileId?: string;
  desktopClassName?: string;
  desktopPadding?: string;
  desktopInnerClassName?: string;
  withMinHeight?: boolean;
  mobileVariant?: "sheet" | "fixed";
};

export default function AuthFormLayout({
  desktop,
  mobile,
  desktopId,
  mobileId,
  desktopClassName = "",
  desktopPadding = "px-10 xl:px-20",
  desktopInnerClassName = "",
  withMinHeight = true,
  mobileVariant = "sheet",
}: AuthFormLayoutProps) {
  return (
    <>
      <section className="hidden min-w-0 flex-1 lg:block">
        <div
          className={`flex h-full items-center justify-center ${desktopPadding} ${desktopClassName}`}
        >
          <div id={desktopId} className={`w-full ${desktopInnerClassName}`}>
            <div
              className={`flex flex-col ${withMinHeight ? "md:min-h-125" : ""}`}
            >
              {desktop}
            </div>
          </div>
        </div>
      </section>

      {mobileVariant === "fixed" ? (
        <div className="fixed inset-x-0 bottom-0 z-50 rounded-t-[24px] bg-white px-5 pb-8 pt-5 lg:hidden">
          <div id={mobileId} className="w-full">
            {mobile}
          </div>
        </div>
      ) : (
        <section className="pointer-events-none absolute inset-0 z-[1000] flex items-end p-0 lg:hidden">
          <div
            role="dialog"
            aria-modal="true"
            className="pointer-events-auto relative isolate flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white pb-[env(safe-area-inset-bottom)] outline-none"
          >
            <div className="my-4 flex min-h-12 w-full flex-1 flex-col overflow-y-auto px-4">
              <div id={mobileId} className="w-full">
                {mobile}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
