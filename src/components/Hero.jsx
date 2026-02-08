import React from "react";
import instagram from "../assets/instagram.png";
import linkedin from "../assets/linkedin.png";
import github from "../assets/github.png";
import { DownloadIcon, Mail } from "lucide-react";
import hero from "../assets/hero.png"
import hi from '../assets/hi.png'
import CV from '../assets/cv.pdf'

const Hero = ({ darkMode }) => {
  const socialIcons = [
    { icon: instagram, link: "https://www.instagram.com/aa120904?igsh=MTFvc3k0cXlheTh3NQ==" },
    { icon: linkedin, link: "https://www.linkedin.com/in/asad-anwar-306060235?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { icon: github, link: "https://github.com/Asad-Anwar-212" },
  ];

  const darkTheme = {
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    decorativeCircle: "bg-orange-500",
  };

  const lightTheme = {
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    decorativeCircle: "bg-orange-300",
  };

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div className=" relative overflow-hidden  flex flex-col py-4">
      <section
        id="home"
        data-aos="fade-up"
        data-aos-delay="250"
        className="container m-auto flex px-4 sm:px-8 lg:px-18
        py-14 lg:py-32 flex-col  lg:flex-row items-center justify-center mt-14 md:h-[80vh]
      
   
        "
      >
        {/* Left Content */}
        <div className="   lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left ">

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 mb-6">
            {socialIcons.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className="transform hover:scale-110 transition-transform duration-300"
              >
                <img
                  src={social.icon}
                  alt="social icon"
                  className={`w-7 h-7 sm:w-10 sm:h-10 object-contain ${darkMode ? "" : "filter brightness-75"
                    }`}
                />
              </a>
            ))}
          </div>

          {/* Heading */}
          <h1
            className={`text-3xl sm:text-4xl lg:text-5xl mb-5 font-bold ${theme.textPrimary}`}
            data-aos="fade-up"
            data-aos-delay="500"
          >
            Hi, I'm Asad
          </h1>

          {/* Sub Text */}
          <p className={
            `mb-6 sm:mb-8 leading-relaxed 

            xl:text-[1.4rem]
             lg:text-[1.1rem]
            sm:max-w-lg
            text-[1rem]
            ${theme.textSecondary} 
            
            `}
            data-aos='fade-up'
            data-aos-delay='600'

          >
            I’m a passionate Frontend  Web Developer who loves building clean, responsive, and user-friendly websites. I enjoy turning ideas into real products using modern technologies like React, Tailwind CSS, and JavaScript.
          </p>
          <div className="w-full pt-4 sm:pt-6 ">
            <div
              className="flex flex-col sm:flex-row justify-center
            lg:justify-start gap-3 sm:gap-4
            "
              data-aos='fade-up'
              data-aos-delay='700'
            >
              <a
                href={CV}
                download
                className=" w-full sm:w-auto ">
                <button
                  className={`w-full sm:w-auto   inline-flex items-center 
                   justify-center text-white 
              bg-linear-to-r from-orange-500 to-amber-500 
              border-0 py-3 px-6 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)]
              rounded-full
              text-base sm:text-lg font-semibold transition-all duration-300 transform
              
                  `}
                >
                  <DownloadIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Download CV



                </button>




              </a>

              <a href="#contact"
                className="w-full sm:w-auto" >
                <button
                  className={`w-full sm:w-auto   inline-flex items-center 
                    justify-center  text-white  bg-linear-to-r from-orange-500 to-amber-500 
              
              border-0 py-3 px-6 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)]
              rounded-full
              text-base sm:text-lg font-semibold transition-all duration-300 transform
              `}
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />

                  Contact Me
                </button>



              </a>

            </div>


          </div>
        

        </div>


          <div className="  lg:w-1/2   max-w-md lg:max-w-lg mt-8 lg:mt-0 flex justify-center  "
          data-aos="fade-left"
          data-aos-delay = '400'
          >
<div className="relative w-4/5 sm:w-3/4 lg:w-full ">
<div className="relative overflow-hidden ">
  <img src={hero} alt="hero image"
  className="w-full  h-auto  object-cover transform hover:scale-105 
  transition-transform duration-500
  " />
  
  <img src={hi} alt="hi icon" 
className="absolute top-4 sm:top-4 left-6 xl:left-10  w-14 h-14 sm:w-20 object-contain 
animate-bounce opacity-90 z-10"

/>

  </div>

</div>

          </div>









      </section>
    </div>
  );
};

export default Hero;
