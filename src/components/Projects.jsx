import { div, line, section, title } from 'framer-motion/client'
import React from 'react'
import {FaExternalLinkAlt, FaGithub} from 'react-icons/fa'

import project2 from '../assets/project2.png'
import project3 from '../assets/project3.png'
import project4 from '../assets/project4.png'
const Projects = ({darkMode}) => {
  const projects = [
  
     {id:1,
      title:'Mango Fortune',
      desc:'Mango Fortune is an AI based image analysis system that detects mangoes from uploaded images verifies fruit presence and identifies two diseases anthracnose and sap burn for smart agriculture support quality improvement',
      image:project2,
      tags:['React' ,'Python']
    },
     {id:2,
      title:'Crave Mart',
      desc:'Crave Mart is a web based ecommerce platform for grocery shopping including fruits vegetables dairy items and daily essentials offering users easy product browsing cart management and convenient online order placement experience',
      image:project3,
      tags:['React' , 'Node.js']
     },
     {id:3,
      title:'Restaurant App',
      desc:'Restaurant App is a mobile and web application for ordering food allowing users to browse menus place orders track deliveries and enjoy fast navigation smooth checkout and efficient order management',
      image:project4,
      tags:['React' , 'Node.js']
     },
       

  ]
  return (
  <section
  id='projects'
  style={{
    backgroundColor: darkMode ? '#111827' : '#f9fafb'
 }}
 className='relative py-24'
 >
  <div
  className='container mx-auto px-4'>
    <div className='text-center mb-10'
    data-aos='fade-up'
    >
      <h2 
      className='text-3xl sm:text-4xl font-bold mb-3'
      style={{
        color: darkMode ? 'white' : ' #1f2937'
      }}
      >
My <span 
style={{
  background:'linear-gradient(to right , #f97316 , #f59e0b)',
  WebkitBackgroundClip:'text',
  color:'transparent'
}}>
  Projects

</span>
<p className='max-w-xl mx-auto'
style={{
  color:darkMode ? '#d1d5db' : '#6b7280'
}}
>
  A showcase of my recent work


</p>
      </h2>


    </div>
<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12'>
  {projects.map((project,index)=>(

    <div 
    key={project.id}
    style={
      {
        background: darkMode ?
        'linear-gradient(to right, #1f2937, #111827)'
        : 'linear-gradient(to right, #ffffff, #f9fafb)',
        borderColor:darkMode ? '#374151' : '#e5e7eb'
    
      }
    }
    className='group rounded-xl border duration-300
    hover:border-orange-500/50 transition-all'
   data-aos= 'fade-up'
   data-aos-delay={index-100}
    
    
    >
<div className='h-46 overflow-hidden rounded-t-xl'>
<img src={project.image} alt={project.title}

className='w-full h-full group-hover:scale-110 transition-transform duraton-500'/>


</div>

<div className='p-4'>
  <h3 className='text-lg font-bold mb-2'
  style={{
    color: darkMode  ? '#d1d5db' : '#f12937'
  }}
  
  >
    {project.title}



  </h3>

  <p className='text-sm mb-3'
  style={{
    color: darkMode ? '#d1d5db' : '#6b7280'
  }}
  
  >
    {project.desc}

  </p>

  <div className='flex flex-wrap gap-1.5 mb-4'>
    {project.tags.map((tag,idx)=>(
      <span 
      key={idx}
      style={{
        backgroundColor: darkMode ? '#373151' : '#f3f4f6',
        color: darkMode ? '#d1d5db' : '#4b5563'
      }}
      className='px-2 py-2 text-xs rounded-full'
      >
        {tag}
        


      </span>
    ))}


  </div>

  <div className='flex gap-2'>
    <a
    href='#'
    style={{
      backgroundColor: darkMode ? '#374151' : '#f3f4f6',
      color:  darkMode ? 'white' : '#374151',
    }}
    className='flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm rounded-lg hover:opacity-90
    transition-colors
    '
    data-aos='zoom-in'
    data-aos-delay='300'
    >

<FaGithub className='text-sm'/>
<span>Code</span>
      
    </a>


       <a
    href='#'
    style={{
      background: 'linear-gradient(to right , #f97316 , #f59e0b)',
      color:  darkMode ? 'white' : '#374151',
    }}
    className='flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-white text-sm rounded-lg hover:shadow-lg
    hover:shadow-orange-500/25 transition-all
    '
    data-aos='zoom-in'
    data-aos-delay='400'
    >

<FaExternalLinkAlt className='text-sm'/>
<span>Demo</span>
      
    </a>

  </div>


</div>

      </div>




  ))}



</div>

<div className='text-center mt-10'>

 <a
    href='#'
    style={{
      background: 'linear-gradient(to right , #f97316 , #f59e0b)',
    
    }}
    className='inline-flex flex items-center font-semibold gap-2 px-7 py-4 text-white text-sm rounded-full hover:shadow-lg
    hover:shadow-orange-500/25 transition-all
    '
    data-aos='zoom-in'
    data-aos-delay='400'
    >

      <FaGithub className='text-sm'/>
      <span>View All Projects</span>

<FaExternalLinkAlt className='text-sm'/>

      
    </a>



</div>


  </div>


  </section>
  )
}

export default Projects