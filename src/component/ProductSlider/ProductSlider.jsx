
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProductSlider({ items }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      
      spaceBetween={10}
      slidesPerView={1}
      className="product-swiper"
    >
      {items?.map((img, index) => (
        <SwiperSlide key={index}>
          <div className="h-72 md:h-80 flex items-center justify-center bg-white ">
            <img
              src={img}
              className="w-full h-full object-contain translate-y-2 md:translate-y-7"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}


