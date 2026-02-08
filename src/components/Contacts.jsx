import { section } from 'framer-motion/client'

import emailjs from '@emailjs/browser';

import { useRef } from 'react';

import hero from '../assets/hero.png'
const Contacts = ({darkMode}) => {
   const form = useRef();

  const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      'service_pz4h9bn',
      'template_heo01ut',
      form.current,
      'TPPto4-4LQ_zu7sUP'  // ← PASTE YOUR REAL KEY HERE FROM DASHBOARD
    )
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      alert('Message sent successfully 🚀');
      e.target.reset();
    })
    .catch((err) => {
      console.error('EmailJS Error:', err);
      console.error('Full error object:', err.text || err);  // This often shows "The user_id parameter is invalid" or similar
      alert(`Something went wrong ❌\nCheck browser console (F12) for details`);
    });
};
  return (
    <section
    id='contact'
    style={{
      backgroundColor: darkMode ? '#111827' : '#f9fafb'
    }}
    className='py-12 sm:py-16 lg:py-24 overflow-hidden'
    
    >
    <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
      <div className='text-center mb-8 sm:mb-10 md:mb-12'
      data-aos='fade-up'
      
      >

        <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 '
        style={
          {
            color: darkMode ? 'white' : '#1f2937'
          }
        }>

          Get In <span
          style={{
            background:'linear-gradient(to right , #f97316, #f59e0b)',
            WebkitBackgroundClip:'text',
            color:'transparent'
          }}
          
          
          >

            Touch
          </span>



        </h2>

        <p className='text-base sm:text-lg md:text-xl'
        
        style={{

          color: darkMode ? '#d1d5db' : '#6b7280'



        }}>

          Let's discuss project
        </p>


      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center order-2 lg:order-1'
      
      data-aos='fade-right'>

       <div className="flex justify-center lg:justify-start">
  <img
    src={hero}
    alt="Contact"
    className="w-full max-w-xs sm:max-w-sm lg:max-w-md h-auto object-contain"
  />
</div>

         <form
          ref={form}
  onSubmit={sendEmail}
      
      style={{
        background:darkMode ? 'linear-gradient(to right , #1f2937 , #111827)'
        : 'linear-gradient(to right , #ffffff , #f9fafb)',
        borderColor: darkMode ? '#374151' : '#e5e7eb'
      }}

      className='rounded-xl p-4 sm:p-5 md:p-6 lg:p-8 border shadow-lg order-1 lg:order-2'
      data-aos = 'fade-left' >
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-4'>

          <input
          type='text'
          placeholder='First Name'
           name="first_name"
          style={{
            backgroundColor: darkMode ? '#374151' : '#faede3',
             borderColor: darkMode ? '#4b5563' : '#d1d5db',
             color: darkMode ? 'white' : '#1f2937'
            }}
         className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base 
         focus:border-orange-500 focus:ring-2
         focus:ring-orange-500/20 transition-all'
         required
          
          />

           <input
          type='text'
          placeholder='Last Name'
          name="last_name" 
          style={{
            backgroundColor: darkMode ? '#374151' : '#faede3',
             borderColor: darkMode ? '#4b5563' : '#d1d5db',
             color: darkMode ? 'white' : '#1f2937'
            }}
         className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base 
         focus:border-orange-500 focus:ring-2
         focus:ring-orange-500/20 transition-all'
         required
          
          />

          


        </div>

         <input
          type='email'
          placeholder='Email Address'
          name="email" 
          style={{
            backgroundColor: darkMode ? '#374151' : '#faede3',
             borderColor: darkMode ? '#4b5563' : '#d1d5db',
             color: darkMode ? 'white' : '#1f2937'
            }}
         className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base 
         focus:border-orange-500 focus:ring-2
         focus:ring-orange-500/20 transition-all mb-3 sm:mb-4'
         required
          
          />


             <input
          type='tel'
          placeholder='Phone Number'
          name="phone"
          style={{
            backgroundColor: darkMode ? '#374151' : '#faede3',
             borderColor: darkMode ? '#4b5563' : '#d1d5db',
             color: darkMode ? 'white' : '#1f2937'
            }}
         className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base 
         focus:border-orange-500 focus:ring-2
         focus:ring-orange-500/20 transition-all mb-3 sm:mb-4'
         required
          
          />

           <textarea
           rows='4'
          placeholder='Your Message'
          name="message" 
          style={{
            backgroundColor: darkMode ? '#374151' : '#faede3',
             borderColor: darkMode ? '#4b5563' : '#d1d5db',
             color: darkMode ? 'white' : '#1f2937'
            }}
         className='w-full py-2 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base 
         focus:border-orange-500 focus:ring-2
         focus:ring-orange-500/20 transition-all mb-3 sm:mb-4 resize-none'
         required
          
          />
       




   <button
          type='submit'
          style={{
            background: 'linear-gradient(to right, #f97316 , #f59e0b)'
          }}
          className='w-full py-2 sm:py-3 text-white font-semibold rounded-lg text-sm sm:text-base
          hover:shadow-lg hover:shadow-orange-500/25
          hover:scale-[1.02] transition-all
          
          '
          >
Send Message
          </button>
        <div>


        </div>




      </form>


      </div>

     


    </div>
      </section>
 
  )
}

export default Contacts