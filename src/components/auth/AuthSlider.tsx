import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { authSlides } from "./authSlides";

export default function AuthSlider() {
  return (
    <section className="min-w-0 flex-1">
      <div
        dir="rtl"
        className="flex lg:h-full items-center px-2 pt-12 lg:px-20 lg:pt-0"
      >
        <div className="auth-slider relative w-full overflow-hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={0}
            loop
            speed={700}
            dir="rtl"
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            className="w-full"
          >
            {authSlides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="flex h-full flex-col items-center justify-start md:justify-center">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="mb-3 h-28 w-28 rounded-2xl bg-white object-contain max-[384px]:mt-2 max-[384px]:mb-1 md:mb-10 md:h-80 md:w-80 md:rounded-none md:bg-transparent"
                  />

                  <h2 className="mb-2 text-center text-2xl font-bold text-white md:mb-3 md:text-[28px] md:text-[#0A0A0A]">
                    {slide.title}
                  </h2>

                  <p className="mb-4 text-center text-sm font-medium leading-6 text-[#737373] md:text-base">
                    {slide.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style>{`
        .auth-slider .swiper-pagination {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 8px;
        }

        .auth-slider .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          margin: 0 3px !important;
          border-radius: 9999px;
          background: #d4d4d4;
          opacity: 0.6;
          transition: all 0.3s ease;
        }

        .auth-slider .swiper-pagination-bullet-active {
          width: 32px;
          background: #171717;
          opacity: 1;
        }

        @media (max-width: 1023px) {
          .auth-slider .swiper-pagination-bullet {
            background: white;
            opacity: 0.5;
          }

          .auth-slider .swiper-pagination-bullet-active {
            background: white;
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
