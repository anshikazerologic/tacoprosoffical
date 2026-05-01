import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import "./burrito.css"; // reuse same CSS
import TacoButton from './TacoButton';

const SummerCarousel = () => {

    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const paginationRef = useRef(null);

    const data = [
        {
            id: 1,
            title: "New Dish Alert",
            desc: `You asked, we made it happen.
Try our new loaded birria burritos—just $12.99`,
            img: "/tp mob offer new dish alert (1).jpg"
        },
        {
            id: 2,
            title: "Happy Hours",
            desc: `Clock out, pull up, and unwind.
$5 margaritas from 4–8 PM - no excuses needed.`,
            img: "/tp mob offer happy hr.jpg"
        },
        {
            id: 3,
            title: "Lunch Special",
            desc: `Lunch break’s tight, cravings aren’t.
Grab a $9.99 taco combo and get back before your boss notices.`,
            img: "/tp mob offer lunch spl.jpg"
        }, {
            id: 4,
            title: "New Dish Alert",
            desc: `You asked, we made it happen.
Try our new loaded birria burritos—just $12.99`,
            img: "/tp mob offer new dish alert (1).jpg"
        },
        {
            id: 5,
            title: "Happy Hours",
            desc: `Clock out, pull up, and unwind.
$5 margaritas from 4–8 PM - no excuses needed.`,
            img: "/tp mob offer happy hr.jpg"
        },
        {
            id: 6,
            title: "Lunch Special",
            desc: `Lunch break’s tight, cravings aren’t.
Grab a $9.99 taco combo and get back before your boss notices.`,
            img: "/tp mob offer lunch spl.jpg"
        },


    ];

    return (
        <div className="carousel-container">

            <Swiper
                modules={[Pagination, Navigation]}
                centeredSlides={true}
                loop={true}
                slidesPerView={'auto'}
                spaceBetween={15}

                onBeforeInit={(swiper) => {
                    setTimeout(() => {
                        if (swiper.params.navigation) {
                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                            swiper.navigation.init();
                            swiper.navigation.update();
                        }

                        if (swiper.params.pagination) {
                            swiper.params.pagination.el = paginationRef.current;
                            swiper.pagination.init();
                            swiper.pagination.update();
                        }
                    });
                }}



                pagination={false}
            >
                {data.map((item) => (
                    <SwiperSlide key={item.id} className="custom-slide2">

                        <h3 className="sw-title2">{item.title}</h3>

                        <img src={item.img} alt={item.title} className='swe' />


                        <p className="sw-desc">{item.desc}</p>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* CONTROLS */}
            <div className="sw-controls-row">

                <div className="" ref={prevRef}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 19 20" fill="none">
                        <path d="M17.4121 10H1.41211M1.41211 10L10.3877 1M1.41211 10L10.3877 19" stroke="#E4531E" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>

                <div className="sw-pagination-container" ref={paginationRef}></div>

                <div className="" ref={nextRef}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 19 20" fill="none">
                        <path d="M1 10H17M17 10L8.02439 1M17 10L8.02439 19" stroke="#E4531E" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>

            </div>



            <TacoButton text="Order Now"
                width={window.innerWidth < 768 ? "155px" : "302px"}
                height={window.innerWidth < 768 ? "51px" : "57px"}
                styleType="1"
                fontSize={window.innerWidth < 768 ? "18px" : "24px"}
            />

        </div>
    );
};

export default SummerCarousel;