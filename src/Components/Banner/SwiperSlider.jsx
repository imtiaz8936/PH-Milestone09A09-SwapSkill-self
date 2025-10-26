import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const SwiperSlider = () => {
    return (
        <div className="w-full h-[80vh] overflow-hidden">
            <Swiper
                spaceBetween={0}
                centeredSlides={true}
                slidesPerView={1}
                loop={true}
                speed={1000}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                allowTouchMove={false}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper h-full"
            >
                <SwiperSlide>
                    <img
                        src="https://i.ibb.co.com/tT0GF4wZ/imagen-3.webp"
                        alt="Slide 1"
                        className="w-full h-full object-cover"
                    />
                </SwiperSlide>

                <SwiperSlide>
                    <img
                        src="https://i.ibb.co.com/sdHfx54d/istockphoto-1399044387-612x612.jpg"
                        alt="Slide 2"
                        className="w-full h-full object-cover"
                    />
                </SwiperSlide>

                <SwiperSlide>
                    <img
                        src="https://i.ibb.co.com/nN6M6rfv/5-DM37553-scaled.jpg"
                        alt="Slide 3"
                        className="w-full h-full object-cover"
                    />
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default SwiperSlider;
