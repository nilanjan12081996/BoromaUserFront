import React, { useRef, useEffect, useState, Suspense } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import {
  about_img_01,
  about_iner,
  about_left_graphic,
  about_right_graphic,
  aboutImg,
  charging_point,
  comfort_img,
  corporate_bus,
  darjeeling_img,
  digha_img,
  dipankar_dey_img,
  groupIcon,
  inner_about_right_bottom,
  IoPawShar01,
  IoPawSharp02,
  IoPawSharp_about_01,
  IoPawSharp_vission01,
  IoPawSharp_vission02,
  live_track_logo,
  mission_vission_dog,
  mission_vission_img,
  mohammad_shadab_img,
  ontime_logo,
  outstation_bus,
  pratik_sen_img,
  puri_img,
  restroom_logo,
  route_bus,
  satyajit_sen_img,
  suvendu_das_img,
  testi_01,
  testi_02,
  testi_03,
  water_logo,
  wifi_logo,
} from "../../assets/images/images";
import { Link } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";
import { BiSolidQuoteRight, FaArrowRight } from "../../assets/icons";

const AboutUs = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  var service_list_setting = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div>
      {/* About Top section start here */}
      <div className="relative pt-0 pb-0 lg:pt-0">
        {/* About section start here */}
        <div className="about_section relative py-24">
          <div className="max-w-6xl mx-auto relative">
            <div className="lg:flex gap-8 px-4 lg:px-0">
              <div
                data-aos="fade-right"
                data-aos-duration="2000"
                className="lg:w-6/12"
              >
                <div className="relative">
                  <img src={about_iner} alt="about_iner" />
                </div>
              </div>
              <div
                data-aos="fade-left"
                data-aos-duration="2000"
                className="lg:w-6/12"
              >
                <div className="section_title_area pb-6">
                  <p className="font-medium text-base lg:text-[13px] text-[#0B2C3F] pb-3 uppercase tracking-wide">
                    ABOUT US
                  </p>
                  <h2 className="text-[#0B2C3F] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold uppercase">
                    Reliable Rides, Seamless Journeys
                  </h2>
                </div>
                <p className="text-[#7B7B7B] text-sm lg:text-[16px] lg:leading-[28px] font-normal pb-4">
                  At BaroMa Transport, we are dedicated to providing seamless
                  and comfortable travel experiences for all your transportation
                  needs. Based in Kolkata, we specialize in reliable bus ticket
                  booking services for both outstation journeys and local city
                  routes. In addition, we offer efficient corporate shuttle
                  solutions tailored to meet the unique requirements of
                  businesses.
                </p>
                <p className="text-[#7B7B7B] text-sm lg:text-[16px] lg:leading-[28px] font-normal pb-4">
                  We provide safe, punctual, and comfortable transportation for
                  all your travel needs, with professional drivers and a
                  reliable fleet.
                </p>
                <p className="text-[#7B7B7B] text-sm lg:text-[16px] lg:leading-[28px] font-normal pb-4">
                  At BaroMa Transport, your journey is our priority—no matter
                  the distance, we ensure every trip is smooth, reliable, and
                  enjoyable.
                </p>
                <Link className="inline-block items-center font-Barlow-Condensed text-[#0B2C3F] uppercase bg-[#C9B25D] font-medium text-xs lg:text-[18px] rounded-0 px-3 mt-10 py-2 lg:px-8 lg:py-5 hover:bg-[#333333] hover:text-white">
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* About section ends here */}

        {/* Our Benefits ends here */}
        <div className="flex justify-between bg-[#0B2C3F]">
          <div className="our_benefits_left w-7/12 flex justify-end">
            <div className="w-8/12 py-20 text-center">
              <p className="font-medium text-base lg:text-[13px] text-[#ffffff] pb-3 uppercase tracking-wide text-center">
                OUR BENEFITS
              </p>
              <h2 className="text-[#ffffff] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold text-center uppercase pb-20">
                <span className="text-[#C9B25D]">
                  comfortable seats and facilities
                </span>{" "}
                <br></br> for your pleasant and <br></br>
                convenient journey
              </h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="mb-14 text-center">
                  <img
                    src={wifi_logo}
                    alt="wifi_logo"
                    className="inline-block mb-2"
                  />
                  <h3 className="text-[#FFFFFF] text-[28px] leading-[30px] font-semibold uppercase">
                    FREE WIFI
                  </h3>
                </div>
                <div className="mb-14 text-center">
                  <img
                    src={water_logo}
                    alt="water_logo"
                    className="inline-block mb-2"
                  />
                  <h3 className="text-[#FFFFFF] text-[28px] leading-[30px] font-semibold uppercase">
                    Water Bottle
                  </h3>
                </div>
                <div className="mb-14 text-center">
                  <img
                    src={live_track_logo}
                    alt="live_track_logo"
                    className="inline-block mb-2"
                  />
                  <h3 className="text-[#FFFFFF] text-[28px] leading-[30px] font-semibold uppercase">
                    Live Track
                  </h3>
                </div>
                <div className="mb-14 text-center">
                  <img
                    src={restroom_logo}
                    alt="restroom_logo"
                    className="inline-block mb-2"
                  />
                  <h3 className="text-[#FFFFFF] text-[28px] leading-[30px] font-semibold uppercase">
                    Restroom
                  </h3>
                </div>
                <div className="mb-14 text-center">
                  <img
                    src={charging_point}
                    alt="charging_point"
                    className="inline-block mb-2"
                  />
                  <h3 className="text-[#FFFFFF] text-[28px] leading-[30px] font-semibold uppercase">
                    Charging POINT
                  </h3>
                </div>
                <div className="mb-14 text-center">
                  <img
                    src={ontime_logo}
                    alt="ontime_logo"
                    className="inline-block mb-2"
                  />
                  <h3 className="text-[#FFFFFF] text-[28px] leading-[30px] font-semibold uppercase">
                    On TIME
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <div className="our_benefits_right w-5/12 flex justify-end">
            <img src={comfort_img} alt="comfort_img" />
          </div>
        </div>
        {/* Our Benefits ends here */}

        {/* Success section start here */}
        <div className="our_success_section py-12 lg:py-24 overflow-hidden ">
          <div className="max-w-6xl mx-auto">
            <div
              data-aos="fade-up"
              data-aos-duration="2000"
              className="service_list_area px-4 lg:px-0"
            >
              <div className="text-center mb-14">
                <p className="font-medium text-base lg:text-[13px] text-[#0B2C3F] pb-3 uppercase tracking-wide text-center">
                  Our Services
                </p>
                <h2 className="text-[#0B2C3F] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold text-center uppercase pb-3">
                  Comprehensive Charter Solution
                </h2>
                <p className="text-base text-[#7B7B7B] w-9/12 mx-auto">
                  At BaroMa Transport, we offer tailored charter services
                  designed to meet diverse travel needs, from corporate shuttles
                  to local and outstation group travel. Our reliable fleet and
                  professional drivers ensure safe, comfortable, and punctual
                  journeys, every time.
                </p>
              </div>
              <div className="lg:flex gap-16">
                <div className="bg-[#ffffff] lg:w-4/12 py-10 px-8 border border-[#D2D2D2] hover:border-[#D2D2D2] text-center mt-12 flex justify-center items-center">
                  <div>
                    <div className="flex justify-center items-center mb-3">
                      <img src={route_bus} alt="route_bus" />
                    </div>
                    <h3 className="text-[28px] leading-[30px] font-Barlow-Condensed text-[#303030] font-semibold pb-4 uppercase">
                      ROUTE BUS
                    </h3>
                    <p className="text-[#7B7B7B] text-[15px] leading-[26px] font-normal">
                      Enjoy reliable everyday commuting within the city with our
                      Route Bus services. We offer convenient schedules and
                      well-maintained buses, ensuring timely, safe, and
                      comfortable travel for your daily urban journeys.
                    </p>
                  </div>
                </div>
                <div className="bg-[#0B2C3F] lg:w-4/12 rounded-0 py-6 px-8 text-center flex justify-center items-center">
                  <div>
                    <div className="flex justify-center items-center mb-3">
                      <img src={outstation_bus} alt="outstation_bus" />
                    </div>
                    <h3 className="text-[28px] leading-[30px] font-Barlow-Condensed text-[#ffffff] font-semibold pb-4 uppercase">
                      Outstation TRAVEL
                    </h3>
                    <p className="text-[#ffffff] text-[15px] leading-[26px] font-normal">
                      Travel to destinations beyond the city with ease using our
                      Outstation Travel services. Whether for groups or
                      individuals, our dependable fleet and skilled drivers
                      provide smooth, secure, and punctual outstation journeys
                      tailored to your needs.
                    </p>
                  </div>
                </div>
                <div className="bg-[#ffffff] lg:w-4/12 py-10 px-8 border border-[#D2D2D2] hover:border-[#D2D2D2] text-center mt-12 flex justify-center items-center">
                  <div>
                    <div className="flex justify-center items-center mb-3">
                      <img src={corporate_bus} alt="corporate_bus" />
                    </div>
                    <h3 className="text-[28px] leading-[30px] font-Barlow-Condensed text-[#303030] font-semibold pb-4 uppercase">
                      CORPORATE
                    </h3>
                    <p className="text-[#7B7B7B] text-[15px] leading-[26px] font-normal">
                      Streamline your team’s mobility with our dedicated
                      Corporate Shuttle services. We deliver efficient, on-time
                      transportation for organizations—ensuring employees travel
                      safely and comfortably to work, meetings, or events.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Success section ends here */}

        {/* Service section start here */}
        <div className="secvice_section bg-[#EFF3F4] py-8">
          <div className="max-w-6xl mx-auto">
            <div className="py-12 lg:py-16 relative">
              <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="section_title_area w-full mx-auto pb-4 lg:pb-8"
              >
                <p className="font-medium text-base lg:text-[13px] text-[#0B2C3F] pb-3 uppercase tracking-wide">
                  Testimonials
                </p>
                <h2 className="text-[#0B2C3F] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold uppercase">
                  What OUR CLIENTS SAY
                </h2>
              </div>
              <div
                data-aos="fade-up"
                data-aos-duration="2000"
                className="service_list_area relative"
              >
                <div className="relative z-10">
                  <Slider {...service_list_setting}>
                    <div className="px-3 py-0">
                      <div className="bg-white px-6 py-14 text-center relative">
                        <h3 className="text-center flex justify-center items-center mb-6">
                          <BiSolidQuoteRight className="text-[#C9B25D] text-4xl" />
                        </h3>
                        <p className="text-[#0B2C3F] text-[14px] leading-[24px] italic pb-4">
                          Traveling with this service has been a great
                          experience! Buses are always on time, clean, and
                          comfortable. Booking tickets is easy and convenient,
                          making every journey smooth and hassle-free.
                        </p>
                        <div className="mt-4 text-center">
                          <div className="flex justify-center items-center">
                            <img
                              src={testi_01}
                              alt="testi_01"
                              className="inline-block mb-2"
                            />
                          </div>
                          <p className="text-[16px] leading-[26px] text-[#0B2C3F] font-Plus-Jakarta-Sans font-bold">
                            SNEHA GUPTA
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-0">
                      <div className="bg-white px-6 py-14 text-center relative">
                        <h3 className="text-center flex justify-center items-center mb-6">
                          <BiSolidQuoteRight className="text-[#C9B25D] text-4xl" />
                        </h3>
                        <p className="text-[#0B2C3F] text-[14px] leading-[24px] italic pb-4">
                          Reliable and professional shuttle service for our
                          company. Our employees appreciate the punctual pickups
                          and comfortable rides. It’s made daily commutes much
                          simpler and stress-free.
                        </p>
                        <div className="mt-4 text-center">
                          <div className="flex justify-center items-center">
                            <img
                              src={testi_02}
                              alt="testi_02"
                              className="inline-block mb-2"
                            />
                          </div>
                          <p className="text-[16px] leading-[26px] text-[#0B2C3F] font-Plus-Jakarta-Sans font-bold">
                            ARJUN MUKHERJEE
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-0">
                      <div className="bg-white px-6 py-14 text-center relative">
                        <h3 className="text-center flex justify-center items-center mb-6">
                          <BiSolidQuoteRight className="text-[#C9B25D] text-4xl" />
                        </h3>
                        <p className="text-[#0B2C3F] text-[14px] leading-[24px] italic pb-4">
                          Affordable and efficient intercity bus bookings with
                          excellent customer support. Whether local routes or
                          outstation travel, they provide dependable and safe
                          transportation every time.
                        </p>
                        <div className="mt-4 text-center">
                          <div className="flex justify-center items-center">
                            <img
                              src={testi_03}
                              alt="testi_03"
                              className="inline-block mb-2"
                            />
                          </div>
                          <p className="text-[16px] leading-[26px] text-[#0B2C3F] font-Plus-Jakarta-Sans font-bold">
                            ROHIT SEN
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-0">
                      <div className="bg-white px-6 py-14 text-center relative">
                        <h3 className="text-center flex justify-center items-center mb-6">
                          <BiSolidQuoteRight className="text-[#C9B25D] text-4xl" />
                        </h3>
                        <p className="text-[#0B2C3F] text-[14px] leading-[24px] italic pb-4">
                          Traveling with this service has been a great
                          experience! Buses are always on time, clean, and
                          comfortable. Booking tickets is easy and convenient,
                          making every journey smooth and hassle-free.
                        </p>
                        <div className="mt-4 text-center">
                          <div className="flex justify-center items-center">
                            <img
                              src={testi_01}
                              alt="testi_01"
                              className="inline-block mb-2"
                            />
                          </div>
                          <p className="text-[16px] leading-[26px] text-[#0B2C3F] font-Plus-Jakarta-Sans font-bold">
                            SNEHA GUPTA
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-0">
                      <div className="bg-white px-6 py-14 text-center relative">
                        <h3 className="text-center flex justify-center items-center mb-6">
                          <BiSolidQuoteRight className="text-[#C9B25D] text-4xl" />
                        </h3>
                        <p className="text-[#0B2C3F] text-[14px] leading-[24px] italic pb-4">
                          Traveling with this service has been a great
                          experience! Buses are always on time, clean, and
                          comfortable. Booking tickets is easy and convenient,
                          making every journey smooth and hassle-free.
                        </p>
                        <div className="mt-4 text-center">
                          <div className="flex justify-center items-center">
                            <img
                              src={testi_01}
                              alt="testi_01"
                              className="inline-block mb-2"
                            />
                          </div>
                          <p className="text-[16px] leading-[26px] text-[#0B2C3F] font-Plus-Jakarta-Sans font-bold">
                            SNEHA GUPTA
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-0">
                      <div className="bg-white px-6 py-14 text-center relative">
                        <h3 className="text-center flex justify-center items-center mb-6">
                          <BiSolidQuoteRight className="text-[#C9B25D] text-4xl" />
                        </h3>
                        <p className="text-[#0B2C3F] text-[14px] leading-[24px] italic pb-4">
                          Traveling with this service has been a great
                          experience! Buses are always on time, clean, and
                          comfortable. Booking tickets is easy and convenient,
                          making every journey smooth and hassle-free.
                        </p>
                        <div className="mt-4 text-center">
                          <div className="flex justify-center items-center">
                            <img
                              src={testi_01}
                              alt="testi_01"
                              className="inline-block mb-2"
                            />
                          </div>
                          <p className="text-[16px] leading-[26px] text-[#0B2C3F] font-Plus-Jakarta-Sans font-bold">
                            SNEHA GUPTA
                          </p>
                        </div>
                      </div>
                    </div>
                  </Slider>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Service section ends here */}
      </div>
    </div>
  );
};

export default AboutUs;
