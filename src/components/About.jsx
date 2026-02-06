import React from 'react';
import aboutImg from '../assets/about.png';

const About = ({ darkMode }) => {
  return (
    <section
      id="about"
      className=" flex items-center justify-center  md:py-24  px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* IMAGE FIRST - appears on top in mobile, left in desktop */}
          <div className="flex justify-center lg:justify-start order-1  ">
            <div className="relative">
              <img
                src={aboutImg}
                alt="Asad - Frontend Developer"
                className="w-[22rem] h-[22rem] sm:w-80 sm:h-80 lg:w-[36rem] lg:h-[36rem] object-cover rounded-2xl  transform hover:scale-105 transition-transform duration-500"
                data-aos="zoom-in"
                data-aos-delay="200"
              />
              {/* Optional decorative blur like in Hero */}
              <div
                className={`absolute -bottom-12 -right-12 w-40 h-40 sm:w-56 sm:h-56 bg-orange-500 rounded-full blur-3xl opacity-20 animate-pulse hidden sm:block`}
              />
            </div>
          </div>

          {/* TEXT CONTENT - comes after image visually */}
          <div
            className="order-2 text-center lg:text-left space-y-6 sm:space-y-8 p-4"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              About Me
            </h2>

            <p
              className={`text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0
                ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              data-aos="fade-up"
              data-aos-delay="500"
            >
              I’m Asad, a passionate Frontend Web Developer with a strong interest in building modern, responsive, and user-friendly web applications. I enjoy turning ideas into functional digital experiences using React, Tailwind CSS, and JavaScript.
              <br /><br />
              I focus on writing clean, maintainable code and continuously improving my skills by working on real-world projects. I’m always excited to learn new technologies and take on new challenges that help me grow as a developer.
            </p>

            <div data-aos="fade-up" data-aos-delay="700">
              <button
                className={`inline-flex items-center justify-center w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4
                  text-base sm:text-lg font-semibold rounded-full
                  bg-gradient-to-r from-orange-500 to-amber-500 text-white
                  hover:shadow-[0_0_40px_rgba(255,165,0,0.5)] hover:scale-105
                  transition-all duration-300 transform border-0`}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;