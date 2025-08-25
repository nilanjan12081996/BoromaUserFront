import { Avatar, Accordion } from "flowbite-react";
import React, { useRef, useEffect, useState, Suspense } from "react";
import { Link } from "react-router-dom";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import {
  about_left_graphic,
  about_right_graphic,
  aboutImg,
  awardsIcon,
  banner_bottom_shape01,
  blog01,
  blog02,
  blog03,
  Boarding_icon,
  charging_point,
  chooseDog,
  comfort_img,
  corporate_bus,
  darjeeling_img,
  digha_img,
  faq_img,
  groomingIcon,
  groupIcon,
  happyClientIcon,
  IoPawShar01,
  IoPawShar05,
  IoPawShar6,
  IoPawSharp02,
  live_track_logo,
  ontime_logo,
  outstation_bus,
  ParaVet_icon,
  Pet_Breeder_icon,
  petGroomersIcon,
  PetMart_icon,
  playBtn,
  ProfessionalVetsIcon,
  puri_img,
  rating_icon,
  ratingIcon,
  restroom_logo,
  round_big,
  round_mid,
  round_small,
  route_bus,
  services_box_left_shape01,
  servicesCat,
  servicesDog,
  setting_icon,
  story01,
  story02,
  story03,
  story04,
  testimonials_quote_icon,
  testyFace,
  testyFace2,
  testyFace3,
  testyImg,
  trainingIcon,
  Transportation_icon,
  useCaes01,
  useCaes_02,
  veterinaryIcon,
  walkingIcon,
  water_logo,
  wifi_logo,
} from "../../assets/images/images";
import {
  AiOutlineClockCircle,
  BiSolidShieldPlus,
  FaArrowRight,
  FaBriefcaseMedical,
  FaPersonBreastfeeding,
  MdVerified,
} from "../../assets/icons";

import AOS from "aos";
import "aos/dist/aos.css";
import Faq from "../FAQ/Faq";

const Landing = () => {
  //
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

  useEffect(() => {
    AOS.init();
  }, []);

  // let userLang = localStorage.getItem("userLanguage");

  // console.log(userLang, "userLanguage body");

  const [userLanguage, setUserLanguage] = useState(
    localStorage.getItem("userLanguage") || "english"
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setUserLanguage(localStorage.getItem("userLanguage") || "english");
    };

    // Listen for the custom storage event
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);
  return (
    <div className="bg-white">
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
                <img src={aboutImg} alt="aboutImg" />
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
                At BaroMa Transport, we are dedicated to providing seamless and
                comfortable travel experiences for all your transportation
                needs. Based in Kolkata, we specialize in reliable bus ticket
                booking services for both outstation journeys and local city
                routes. In addition, we offer efficient corporate shuttle
                solutions tailored to meet the unique requirements of
                businesses.
              </p>
              <p className="text-[#7B7B7B] text-sm lg:text-[16px] lg:leading-[28px] font-normal pb-4">
                We provide safe, punctual, and comfortable transportation for
                all your travel needs, with professional drivers and a reliable
                fleet.
              </p>
              <p className="text-[#7B7B7B] text-sm lg:text-[16px] lg:leading-[28px] font-normal pb-4">
                At BaroMa Transport, your journey is our priority—no matter the
                distance, we ensure every trip is smooth, reliable, and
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

      {/* Service section start here */}
      <div className="secvice_section">
        <div className="max-w-6xl mx-auto">
          <div className="py-12 lg:py-16 relative">
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
              className="section_title_area w-full mx-auto pb-4 lg:pb-8"
            >
              <p className="font-medium text-base lg:text-[13px] text-[#0B2C3F] pb-3 uppercase tracking-wide">
                let’s ride together
              </p>
              <h2 className="text-[#0B2C3F] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold uppercase">
                POPULAR DESTINATIONS
              </h2>
            </div>
            <div
              data-aos="fade-up"
              data-aos-duration="2000"
              className="service_list_area relative"
            >
              <div className="relative z-10">
                <Slider {...service_list_setting}>
                  <div className="px-0 py-0">
                    <div className="bg-white relative">
                      <div className="mb-3">
                        <img src={puri_img} alt="puri_img" />
                      </div>
                      <div className="tour_title">
                        <div className="absolute left-0 bottom-[40px] w-full flex justify-between items-center px-6">
                          <h3 className="text-[30px] leading-[30px] text-[#ffffff] font-medium pb-0">
                            PURI
                          </h3>
                          <Link className="text-[#ffffff] hover:text-[#C9B25D] text-xl font-medium flex justify-center items-center gap-1">
                            <FaArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-0 py-0">
                    <div className="bg-white relative">
                      <div className="mb-3">
                        <img src={digha_img} alt="digha_img" />
                      </div>
                      <div className="tour_title">
                        <div className="absolute left-0 bottom-[40px] w-full flex justify-between items-center px-6">
                          <h3 className="text-[30px] leading-[30px] text-[#ffffff] font-medium pb-0">
                            DIGHA
                          </h3>
                          <Link className="text-[#ffffff] hover:text-[#C9B25D] text-xl font-medium flex justify-center items-center gap-1">
                            <FaArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-0 py-0">
                    <div className="bg-white relative">
                      <div className="mb-3">
                        <img src={darjeeling_img} alt="darjeeling_img" />
                      </div>
                      <div className="tour_title">
                        <div className="absolute left-0 bottom-[40px] w-full flex justify-between items-center px-6">
                          <h3 className="text-[30px] leading-[30px] text-[#ffffff] font-medium pb-0">
                            DARJEELING
                          </h3>
                          <Link className="text-[#ffffff] hover:text-[#C9B25D] text-xl font-medium flex justify-center items-center gap-1">
                            <FaArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-0 py-0">
                    <div className="bg-white relative">
                      <div className="mb-3">
                        <img src={puri_img} alt="puri_img" />
                      </div>
                      <div className="tour_title">
                        <div className="absolute left-0 bottom-[40px] w-full flex justify-between items-center px-6">
                          <h3 className="text-[30px] leading-[30px] text-[#ffffff] font-medium pb-0">
                            PURI
                          </h3>
                          <Link className="text-[#ffffff] hover:text-[#C9B25D] text-xl font-medium flex justify-center items-center gap-1">
                            <FaArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-0 py-0">
                    <div className="bg-white relative">
                      <div className="mb-3">
                        <img src={digha_img} alt="digha_img" />
                      </div>
                      <div className="tour_title">
                        <div className="absolute left-0 bottom-[40px] w-full flex justify-between items-center px-6">
                          <h3 className="text-[30px] leading-[30px] text-[#ffffff] font-medium pb-0">
                            DIGHA
                          </h3>
                          <Link className="text-[#ffffff] hover:text-[#C9B25D] text-xl font-medium flex justify-center items-center gap-1">
                            <FaArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-0 py-0">
                    <div className="bg-white relative">
                      <div className="mb-3">
                        <img src={darjeeling_img} alt="darjeeling_img" />
                      </div>
                      <div className="tour_title">
                        <div className="absolute left-0 bottom-[40px] w-full flex justify-between items-center px-6">
                          <h3 className="text-[30px] leading-[30px] text-[#ffffff] font-medium pb-0">
                            DARJEELING
                          </h3>
                          <Link className="text-[#ffffff] hover:text-[#C9B25D] text-xl font-medium flex justify-center items-center gap-1">
                            <FaArrowRight />
                          </Link>
                        </div>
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
                At BaroMa Transport, we offer tailored charter services designed
                to meet diverse travel needs, from corporate shuttles to local
                and outstation group travel. Our reliable fleet and professional
                drivers ensure safe, comfortable, and punctual journeys, every
                time.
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
                    Streamline your team’s mobility with our dedicated Corporate
                    Shuttle services. We deliver efficient, on-time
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

      {/* comfort section start here */}
      <div className="comfort_atra">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-[#ffffff] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold text-center uppercase w-9/12 mx-auto">
            Comfort, safety, and speed – everything for your journey
          </h2>
          <Link className="inline-block items-center font-Barlow-Condensed text-[#0B2C3F] uppercase bg-[#C9B25D] font-medium text-xs lg:text-[18px] rounded-0 px-3 mt-10 py-2 lg:px-8 lg:py-5 hover:bg-[#333333] hover:text-white">
            Read More
          </Link>
        </div>
      </div>
      {/* comfort section start here */}

      {/* FAQ section start here */}
      <div className="secvice_section">
        <div className="max-w-6xl mx-auto">
          <div className="flex py-12 lg:py-28 ">
            <div className="w-6/12 relative">
              <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="section_title_area w-full mx-auto pb-4 lg:pb-8"
              >
                <p className="font-medium text-base lg:text-[13px] text-[#0B2C3F] pb-3 uppercase tracking-wide">
                  questions & Answers
                </p>
                <h2 className="text-[#0B2C3F] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold uppercase">
                  Popular Questions <br></br> About Transfers
                </h2>
              </div>
              <div
                data-aos="fade-up"
                data-aos-duration="2000"
                className="service_list_area relative"
              >
                <div className="home_faq_wrap">
                  <Faq />
                </div>
              </div>
            </div>
            <div className="w-6/12">
              <img src={faq_img} alt="faq_img" className="" />
            </div>
          </div>
        </div>
      </div>
      {/* FAQ section ends here */}

      {/* Blogs section start here */}
      <div className="blog_section py-24 bg-[#EFF3F4]">
        <div className="max-w-6xl mx-auto">
          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            className="section_title_area w-full lg:w-7/12 mx-auto pb-12"
          >
            <p className="font-medium text-base lg:text-[13px] text-[#0B2C3F] pb-3 uppercase tracking-wide text-center">
              OUR BLOG
            </p>
            <h2 className="text-[#0B2C3F] text-[25px] leading-[35px] lg:text-[52px] lg:leading-[55px] font-semibold text-center uppercase">
              RECENT ARTICLES
            </h2>
          </div>
          <div
            data-aos="fade-up"
            data-aos-duration="2000"
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 lg:px-0"
          >
            <div className="bg-white rounded-0 shadow-sm">
              <div>
                <img src={blog01} alt="blog01" className="w-full rounded-0" />
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center">
                  <AiOutlineClockCircle className="text-[#C9B25D] mr-1 text-base" />
                  <p className="text-xs text-[#9BA9B1]">October 14, 2024</p>
                </div>
                <h3 className="text-[18px] leading-[22px] text-[#363636] font-semibold pb-0 uppercase">
                  The Art of Slow Travel and Why Taking the Bus Is Making a
                  Comeback
                </h3>
              </div>
            </div>
            <div className="bg-white rounded-0 shadow-sm">
              <div>
                <img src={blog02} alt="blog02" className="w-full rounded-0" />
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center">
                  <AiOutlineClockCircle className="text-[#C9B25D] mr-1 text-base" />
                  <p className="text-xs text-[#9BA9B1]">October 14, 2024</p>
                </div>
                <h3 className="text-[18px] leading-[22px] text-[#363636] font-semibold pb-0 uppercase">
                  Why the Road Less Traveled Often Begins with a Bus Ticket
                </h3>
              </div>
            </div>
            <div className="bg-white rounded-0 shadow-sm">
              <div>
                <img src={blog03} alt="blog03" className="w-full rounded-0" />
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center">
                  <AiOutlineClockCircle className="text-[#C9B25D] mr-1 text-base" />
                  <p className="text-xs text-[#9BA9B1]">October 14, 2024</p>
                </div>
                <h3 className="text-[18px] leading-[22px] text-[#363636] font-semibold pb-0 uppercase">
                  Beyond the Destination: The Hidden Beauty of Bus Journeys
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Blogs section ends here */}
    </div>
  );
};

export default Landing;
