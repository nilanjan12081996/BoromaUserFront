import { Link } from "react-router-dom";

import {
  AiOutlineDiscord,
  BiLogoTwitter,
  BsInstagram,
  BsTelephone,
  BsTwitterX,
  FaArrowRightLong,
  FaFacebookF,
  FaYoutube,
  FiMail,
} from "../../assets/icons";
import { useEffect, useState } from "react";
import {
  footerLogo,
  IoPawShar03,
  IoPawShar04,
  newsLady,
  phoneIcon,
} from "../../assets/images/images";
import { TextInput } from "flowbite-react";

const Footer = () => {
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
  console.log("userLanguagefooter", userLanguage);

  return (
    <div className="footer_area px-4 lg:px-0 pt-6">
      <div className="max-w-6xl mx-auto">
        <div className="md:flex justify-between lg:py-12">
          <div className="w-full lg:w-4/12 text-center lg:text-left mb-8 lg:mb-0">
            <div className="lg:flex justify-start inline-block">
              <img src={footerLogo} alt="footerLogo" className="mb-8" />
            </div>
            <h3 className="text-white text-[26px] leading-[32px] font-semibold uppercase pb-4">
              caring about your safety with professional drivers and modern
              buses
            </h3>
            <div className="mt-8">
              <ul className="flex justify-center lg:justify-start gap-5">
                <li>
                  <Link
                    to="#"
                    target="_blank"
                    className="w-[50px] h-[50px] text-[#C9B25D] hover:text-black rounded-full hover:bg-[#C9B25D] block flex justify-center items-center border border-[#C9B25D]"
                  >
                    <FaFacebookF className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    target="_blank"
                    className="w-[50px] h-[50px] text-[#C9B25D] hover:text-black rounded-full hover:bg-[#C9B25D] block flex justify-center items-center border border-[#C9B25D]"
                  >
                    <BsInstagram className="text-xl" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full lg:w-6/12 lg:flex">
            <div className="w-full lg:w-6/12 lg:pl-10 text-center lg:text-left mb-8 lg:mb-0">
              <h3 className="text-[#C9B25D] font-semibold text-[30px] leading-[36px] pb-6">
                QUICK LINKS
              </h3>
              <ul>
                <li>
                  <Link
                    to="/about-us"
                    className="text-base leading-[25px] text-[#F3F3F3] font-medium pb-3 hover:text-[#C9B25D] flex items-center"
                  >
                    <FaArrowRightLong className="text-[#C9B25D] mr-2" />
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our-blog"
                    className="text-sm leading-[25px] text-[#F3F3F3] font-medium pb-3 hover:text-[#C9B25D] flex items-center"
                  >
                    <FaArrowRightLong className="text-[#C9B25D] mr-2" />
                    Our Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    className="text-sm leading-[25px] text-[#F3F3F3] font-medium pb-3 hover:text-[#C9B25D] flex items-center"
                  >
                    <FaArrowRightLong className="text-[#C9B25D] mr-2" />
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div className="w-full lg:w-6/12 lg:pl-4 text-center lg:text-left mb-8 lg:mb-0">
              <h3 className="text-[#C9B25D] font-semibold text-[30px] leading-[36px] pb-6">
                CONTACT
              </h3>
              <div className="mb-4 flex items-center">
                <FiMail className="text-[#C9B25D] mr-2" />
                <p className="text-sm text-white">
                  baromatransport7777@gmail.com
                </p>
              </div>
              <div className="mb-4 flex items-center">
                <BsTelephone className="text-[#C9B25D] mr-2" />
                <p className="text-sm text-white">+91 1236789085 </p>
              </div>
              <div className="mb-4 flex items-center">
                <BsTelephone className="text-[#C9B25D] mr-2" />
                <p className="text-sm text-white">+91 1236789085 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer bottom start here */}
      <div className="justify-between items-center mt-2 text-center bg-[#092839]">
        <div className="py-6">
          <p className="text-xs text-white font-normal">
            <span className="text-[#C9B25D]">BaroMa Transport</span> © All
            Rights Reserved - 2025
          </p>
        </div>
      </div>
      {/* Footer bottom ends here */}
    </div>
  );
};

export default Footer;
