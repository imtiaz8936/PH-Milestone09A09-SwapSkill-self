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
                speed={1000} // smooth transition speed
                autoplay={{
                    delay: 2000, // no pause between slides
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                allowTouchMove={false} // disable manual dragging (optional)
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper h-full"
            >
                <SwiperSlide>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
                        alt="Slide 1"
                        className="w-full h-full object-cover"
                    />
                </SwiperSlide>

                <SwiperSlide>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
                        alt="Slide 2"
                        className="w-full h-full object-cover"
                    />
                </SwiperSlide>

                <SwiperSlide>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
                        alt="Slide 3"
                        className="w-full h-full object-cover"
                    />
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default SwiperSlider;
