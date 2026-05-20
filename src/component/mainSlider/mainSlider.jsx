
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import img1 from "../../assets/img/slider-image-1.jpeg"
import img2 from "../../assets/img/slider-image-2.jpeg"
import img3 from "../../assets/img/grocery-banner.png"
import img4 from "../../assets/img/grocery-banner-2.jpeg"
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function MainSlider({ items }) {
    return (

        <div className="flex flex-row">
            <div className="w-1/3">
                <img src={img1} className="w-full secondImg" />
                <img src={img2} className="w-full secondImg" />

            </div>
            <div className="w-2/3">
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={10}
                    slidesPerView={1}
                >

                    <SwiperSlide><img src={img3} className="w-full mainImg" /></SwiperSlide>
                    <SwiperSlide><img src={img4} className="w-full mainImg" /></SwiperSlide>

                </Swiper>

            </div>

        </div>

    );
}