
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
                <img src={img1} className="w-full h-[100px] md:h-[150px] lg:h-[200px] object-cover rounded-lg" />
                <img src={img2} className="w-full h-[100px] md:h-[150px] lg:h-[200px] object-cover rounded-lg" />

            </div>
            <div className="w-2/3">
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={10}
                    slidesPerView={1}
                >

                    <SwiperSlide><img src={img3} className="w-full h-[200px] md:h-[300px] lg:h-[400px] object-cover rounded-lg" /></SwiperSlide>
                    <SwiperSlide><img src={img4} className="w-full h-[200px] md:h-[300px] lg:h-[400px] object-cover rounded-lg " /></SwiperSlide>

                </Swiper>

            </div>

        </div>

    );
}