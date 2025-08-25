import React, { useRef, useEffect, useState } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import {
  Navbar,
  Button,
  Modal,
  Label,
  TextInput,
  Select,
  MegaMenu,
  Checkbox,
} from "flowbite-react";
import logo from "../../assets/imagesource/logo.png";
import {
  about_banner_img,
  banner_content_top_shape01,
  banner_top_shape,
  gallery_banner_pic,
  IoPawSharp_banner01,
  IoPawSharp_banner02,
  IoPawSharp_banner03,
  IoPawSharp_iner_banner01,
  IoPawSharp_inner_banner02,
  LoginImg,
  service_banner_pic,
  video_play_btn,
  videoFrame,
} from "../../assets/images/images";
import {
  BiSolidBus,
  BiSolidCalendar,
  BiSolidUser,
  BsTwitterX,
  FaCirclePlay,
  FaYoutube,
  FcGoogle,
  GiHamburgerMenu,
  RxArrowRight,
  SlLocationPin,
} from "../../assets/icons";
import RegisterModal from "../../pages/AuthNew/ResgisterModal";
import LoginModal from "../../pages/AuthNew/LoginModal";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../reducers/AuthSlice";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { featuresVideo } from "../../reducers/PdfUploadSlice";

const Header = () => {
  const location = useLocation();
  const { featuresVideoList } = useSelector((state) => state?.pdfs);
  const [videoPath, setVideoPath] = useState("");
  const nevigate = useNavigate();
  const dispatch = useDispatch();
  const [token, setToken] = useState(null);

  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const toggleRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false); // New state for category submenu

  const handleToggleClick = () => {
    setMenuOpen((prev) => !prev);
  };
  const handleMenuItemClick = (menuItem) => {
    if (menuItem === "item5") {
      // For Categories, open the submenu instead of closing the main menu
      // setSubmenuOpen(true);
      setSubmenuOpen((prev) => !prev);
      return;
    }
    if (toggleRef.current) {
      toggleRef.current.click();
    }
    setActiveMenuItem(menuItem);
    setMenuOpen(false);
  };
  // Select Language start here
  // const [userLanguage, setUserLanguage] = useState("english");
  // useEffect(() => {
  //   console.log("userLanguageheader", userLanguage);

  //   localStorage.setItem("userLanguage", userLanguage ? userLanguage : "");
  // }, [userLanguage]);
  // // Select Language ends here
  // console.log(userLanguage, "userLanguage");
  useEffect(() => {
    dispatch(
      featuresVideo({
        limit: 5,
        page: 1,
      })
    );
  }, []);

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

  const [isVisible, setIsVisible] = useState(true);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };
  const naviagte = useNavigate();

  const [openLoginModal, setOpenLoginModal] = useState(false);
  const [openRegistrationModal, setOpenRegistrationModal] = useState(false);

  const handleLogin = () => {
    setOpenRegistrationModal(false);
    setOpenLoginModal(true);
  };
  const handleSignup = () => {
    setOpenLoginModal(false);
    setOpenRegistrationModal(true);
  };

  // const handleLoginClose = () => {
  //   setOpenLoginModal(false);
  //   nevigate("/home");
  // };
  const handleLogout = () => {
    dispatch(logout());
    nevigate("/");
    setToken(null);
  };

  useEffect(() => {
    const token = localStorage.getItem("seneriToken");
    setToken(token);
  }, [token]);

  // console.log("Token", token);

  const handleGetStart = () => {
    if (token) {
      naviagte("/home");
    } else {
      setOpenLoginModal(true);
    }
  };

  const baseUrl = featuresVideoList?.baseUrl;
  return (
    <>
      <ToastContainer />
      <div
        className={
          location.pathname === "/"
            ? "header_section w-full lg:pb-16"
            : "header_section_inner_page w-full lg:pb-0"
        }
      >
        <div className="pt-3 pb-8 lg:pb-16 px-5 md:px-3 md:pt-4 flex max-w-6xl mx-auto">
          <div className="w-full">
            <div className="header_top flex justify-between items-center relative z-10">
              <div className="w-4/12 lg:w-auto">
                {/* Logo area start here */}
                <div className="mr-2">
                  <Link to="/">
                    <img src={logo} className="my-0 w-11/12" />
                  </Link>
                </div>
                {/* Logo area ends here */}
              </div>
              {/* Main menu start here */}
              <div className="menu_section pb-0">
                <div className="main_menu">
                  <Navbar fluid rounded className="bg-transparent">
                    <div className="mobile_icon md:order-2 block md:hidden">
                      {/* <Navbar.Toggle ref={toggleRef} /> */}
                      <button
                        ref={toggleRef}
                        className="toggle-button"
                        onClick={handleToggleClick}
                      >
                        <GiHamburgerMenu className="text-2xl text-[#ff59d8]" />
                      </button>
                    </div>
                    <Navbar.Collapse
                      className={`mobile_menu_area w-80 rounded-xl border border-gray-700 md:border-0 absolute right-6 top-16 z-10 bg-white md:bg-transparent md:static px-4 pb-2 md:px-0 md:pb-0 lg:bg-transparent ${
                        menuOpen ? "block" : "hidden"
                      }`}
                    >
                      <li>
                        <NavLink
                          className={
                            activeMenuItem === "item1" ? "active" : "text-black"
                          }
                          onClick={() => handleMenuItemClick("item1")}
                          to="/"
                        >
                          Home
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={
                            activeMenuItem === "item2"
                              ? "active"
                              : "text-[#ececec]"
                          }
                          onClick={() => {
                            handleMenuItemClick("item2");
                          }}
                          active
                          to="/about-us"
                        >
                          About Us
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={
                            activeMenuItem === "item3" ? "active" : "text-black"
                          }
                          onClick={() => handleMenuItemClick("item3")}
                          to="/manage-bookings"
                        >
                          Manage Bookings
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={
                            activeMenuItem === "item4" ? "active" : "text-black"
                          }
                          onClick={() => handleMenuItemClick("item4")}
                          to="/blog"
                        >
                          Blog
                        </NavLink>
                      </li>
                    </Navbar.Collapse>
                  </Navbar>
                </div>
              </div>
              {/* Main menu ends here */}
              {/* Login section start here */}
              <div className="mr-0 lg:mr-0 flex items-center justify-end mt-[5px] lg:mt-0 w-[170px] lg:w-auto">
                <div className="w-full lg:w-auto mr-2 lg:mr-0">
                  {token ? (
                    <button
                      onClick={() => handleLogout()}
                      className="text-[#ffffff] h-[34px] lg:h-[42px] bg-transparent border border-[#C9B25D] font-medium text-xs lg:text-base rounded-md px-2 py-1 lg:px-5 lg:py-2 hover:bg-[#C9B25D] hover:text-white lg:mr-2 md:mr-4"
                    >
                      Logout
                    </button>
                  ) : (
                    <button
                      onClick={() => handleLogin()}
                      className="text-[#ffffff] h-[34px] lg:h-[42px] bg-transparent border border-[#C9B25D] font-medium text-xs lg:text-base rounded-md px-2 py-1 lg:px-5 lg:py-2 hover:bg-[#C9B25D] hover:text-white lg:mr-2 md:mr-4"
                    >
                      Log In
                    </button>
                  )}

                  <button
                    onClick={() => handleGetStart()}
                    className="text-white h-[34px] lg:h-[42px] bg-[#C9B25D] font-medium text-xs lg:text-base rounded-md px-2 py-0 lg:px-5 lg:py-2 hover:bg-[#333333] hover:text-white ml-2 lg:ml-0"
                  >
                    <div className="flex items-center">Register</div>
                  </button>
                </div>
              </div>
              {/* Login section ends here */}
            </div>
          </div>
        </div>
        {location.pathname === "/" ? (
          <>
            <div className="banner_content px-5 lg:px-0 pb-4 lg:pb-16">
              <div className="max-w-6xl mx-auto relative">
                <div
                  data-aos="fade-right"
                  data-aos-duration="2000"
                  className="lg:w-5/12 lg:py-20 relative z-20"
                >
                  <h2 className="text-[25px] leading-[30px] lg:text-[128px] lg:leading-[110px] font-semibold text-[#ffffff] pb-4 lg:pb-6 uppercase">
                    <span className="text-[#C9B25D] ">INDIAN</span> Intercity
                    Routes
                  </h2>
                  <p className="text-sm lg:text-[34px] lg:leading-[34px] text-[#ffffff] font-semibold font-Barlow-Condensed uppercase absolute right-[-110px] bottom-[100px]">
                    BOOK TICKETS<br></br> ONLINE AND<br></br> TRAVEL WITH EASE
                  </p>
                </div>
                <div className="main_search bg-white">
                  <div className="flex items-center">
                    <div className="w-2/12 border-r border-[#E2E2E2] px-4 py-2">
                      <div className="mb-0 flex items-center">
                        <SlLocationPin className="text-[#C9B25D] mr-2" />
                        <p className="text-sm text-[#A9A9A9]">From:</p>
                      </div>
                      <TextInput
                        id="base"
                        type="text"
                        sizing="md"
                        placeholder="Select Location"
                      />
                    </div>
                    <div className="w-2/12 border-r border-[#E2E2E2] px-4 py-2">
                      <div className="mb-0 flex items-center">
                        <SlLocationPin className="text-[#C9B25D] mr-2" />
                        <p className="text-sm text-[#A9A9A9]">To:</p>
                      </div>
                      <TextInput
                        id="base"
                        type="text"
                        sizing="md"
                        placeholder="Select Destination"
                      />
                    </div>
                    <div className="w-2/12 border-r border-[#E2E2E2] px-4 py-2">
                      <div className="mb-0 flex items-center">
                        <BiSolidCalendar className="text-[#C9B25D] mr-2" />
                        <p className="text-sm text-[#A9A9A9]">Date:</p>
                      </div>
                      <TextInput
                        id="base"
                        type="text"
                        sizing="md"
                        placeholder="Departure"
                      />
                    </div>
                    <div className="w-2/12 border-r border-[#E2E2E2] px-4 py-2">
                      <div className="mb-0 flex items-center">
                        <BiSolidUser className="text-[#C9B25D] mr-2" />
                        <p className="text-sm text-[#A9A9A9]">Passenger:</p>
                      </div>
                      <TextInput
                        id="base"
                        type="text"
                        sizing="md"
                        placeholder="1 adult"
                      />
                    </div>
                    <div className="w-2/12 px-4 py-2">
                      <div className="mb-0 flex items-center">
                        <BiSolidBus className="text-[#C9B25D] mr-2" />
                        <p className="text-sm text-[#A9A9A9]">Travel Type:</p>
                      </div>
                      <TextInput
                        id="base"
                        type="text"
                        sizing="md"
                        placeholder="Outstation Bus"
                      />
                    </div>
                    <div className="w-2/12 search_btn">
                      <Button type="submit">Search</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : location.pathname === "/about-us" ? (
          <>
            <img
              src={about_banner_img}
              alt="about_banner_img"
              className="absolute left-0 top-0"
            />
            <div className="banner_content px-5 lg:px-0">
              <div className="max-w-6xl mx-auto relative">
                <div className="lg:flex">
                  <div
                    data-aos="fade-up"
                    data-aos-duration="2000"
                    className="w-full lg:w-full lg:py-28 relative z-20"
                  >
                    <div className="relative text-center">
                      <h2 className="text-[25px] leading-[30px] lg:text-[90px] lg:leading-[100px] font-semibold uppercase text-[#FFFFFF] pb-2 lg:pb-6 relative z-10">
                        About Us
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : location.pathname === "/faq" ? (
          <>
            <img
              src={about_banner_img}
              alt="about_banner_img"
              className="absolute left-0 top-0"
            />
            <div className="banner_content px-5 lg:px-0">
              <div className="max-w-6xl mx-auto relative">
                <div className="lg:flex">
                  <div className="w-full lg:w-full lg:py-28 relative z-20">
                    <div className="relative text-center">
                      <h2 className="text-[25px] leading-[30px] lg:text-[90px] lg:leading-[100px] font-semibold uppercase text-[#FFFFFF] pb-2 lg:pb-6 relative z-10">
                        FAQ
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          "Other Page"
        )}
      </div>
      {openLoginModal && (
        <LoginModal
          openLoginModal={openLoginModal}
          setOpenLoginModal={setOpenLoginModal}
          setOpenRegistrationModal={setOpenRegistrationModal}
          openRegistrationModal={openRegistrationModal}
        />
      )}
      {/* Login Start here */}
      {/* Registration Start here */}

      {openRegistrationModal && (
        <RegisterModal
          openRegistrationModal={openRegistrationModal}
          setOpenRegistrationModal={setOpenRegistrationModal}
          openLoginModal={openLoginModal}
          setOpenLoginModal={setOpenLoginModal}
        />
      )}
      {/* Registration Start here */}
    </>
  );
};

export default Header;
