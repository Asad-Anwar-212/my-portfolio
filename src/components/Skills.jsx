import React from 'react'
import laravel from '../assets/laravel.png'
import framer_motion from '../assets/framer_motion.png'
import vue from '../assets/vue.png'
import react from '../assets/react.png'
import tailwind from '../assets/tailwind.png'
import firebase from '../assets/firebase.png'
import python from '../assets/python.png'
import vite from '../assets/vite.png'


const Skills = ({ darkMode }) => {
  const skills = [
    { name: 'HTML',   icon:"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", level: 95, color: 'from-orange-500 to-amber-500' },
    { name: 'CSS', icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", level: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'Javascipt', icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" , level: 70, color: 'from-yellow-500 to-amber-500' },
    { name: 'React', icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", level: 70, color: 'from-cyan-500 to-blue-500' },
    { name: 'Tailwind CSS', icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", level: 90, color: 'from-teal-500 to-cyan-500' },
    { name: 'Boostrap', icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg", level: 92, color: 'from-green-500 to-emerald-500' },
   
  ]
  return (
    <section
      id='skills'
      style={{
        backgroundColor: darkMode ? "#111827" : "#f9fafb"
      }}
      className=' relative overflow-hidden'
    >
      <div className='py-14 relative overflow-hidden'>
        <div className='container px-5 py-14 mx-auto'>
          <div className='text-center mb-20'
            data-aos='fade-up'
          >
            <h1 className='sm:text-4xl text-3xl font-bold title-font mb-4'
              style={{

                color: darkMode ? 'white' : '#1f2937'
              }}

            >
              My <span
                style={{
                  background: 'linear-gradient(to right , #f97316 , #f59e06)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent'
                }}

              >
                Skills


              </span>

            </h1>
         

          </div>

          <div
            className='flex flex-wrap -m-4  '
            data-aos='fade-up'
            data-aos-delay='200'

          >

            {skills.map((skill, index) => (
  <div
    key={index}
    className="p-4 lg:w-2/4 md:w-1/2 w-full"
    data-aos="fade-up"
    data-aos-delay={`${300 + index * 100}`}
  >
    <div
      style={{
        background: darkMode
          ? "linear-gradient(to bottom right, #1f2937, #111827)"
          : "linear-gradient(to bottom right, #ffffff, #f3f4f6)",
        borderColor: darkMode ? "#374151" : "#e5e7eb",
      }}
      className="h-full p-6 rounded-2xl border hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 group hover:shadow-lg"
    >
      <div className="flex items-center mb-6">
        <div
          className="w-16 h-16 rounded-xl  p-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
        >
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-full h-full object-contain"
          />
        </div>

        <h3
          className="text-2xl font-bold ml-4"
          style={{
            color: darkMode ? "white" : "#1f2937",
          }}
        >
          {skill.name}
        </h3>
      </div>
<div className='flex justify-between mb-2'>
  
      <span
        className="font-medium"
        style={{
          color: darkMode ? "#d1d5db" : "#6b7280",
        }}
      >
        Proficiency
      </span>
      <span
      style={{
        background:"linear-gradient(to right, #f97316, #f59e0b)",
        backgroundClip:'text',
        color:'transparent'
      }}
      
      className='font-bold'
      
      >
        {skill.level}%


      </span>
</div>
      <div className='w-full rounded-full h-3 overflow-hidden'
style={{
  backgroundColor:darkMode ? '#374151' : '#e5e7eb'
}}
>
  <div className={`h-full rounded-full bg-linear-to-r ${skill.color} transition-all duration-1000 ease-out`}
  style={{width: `${skill.level}%`}}
  >

  
</div>


    </div>

    <div className={`mt-6 pt-4 border-t
    ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}>

      <div className='h-1 rounded-full opacity-70 group-hover:w-full transition-all duration-500 w-1/3'
      style={{
        background: 'linear-gradient(to right , #f97316,#f59e0b)'
      }}
      
      
      
      >


      </div>

    </div>

    <div>

    </div>
    </div>
    
            
  </div>
))}



          </div>


        </div>


      </div>


    </section>
  )
}

export default Skills