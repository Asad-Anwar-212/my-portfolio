import { motion } from "framer-motion";
import { Sun, Moon, Menu, X } from 'lucide-react';   
import React from 'react'       

const Navbar = ({darkMode ,   toggleDarkMode}) => {
    const [activeSection, setActiveSection] = React.useState('home');
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const navItems = [
        { name: 'Home', link: '#home' },
        { name: 'About', link: '#about' },
        { name: 'Projects', link: '#projects' },
        { name: 'Skills', link: '#skills' },
        { name: 'Contact', link: '#contact' }
    ];
    const ligthstColor = {
        navBg: 'bg-linear-to-br from-orange-200 to-white-100',
        textPrimary: 'text-gray-900',
        textSecondary: 'text-gray-800',
        textHover: 'text-orange-500',
        textActive: 'text-orange-600',
        indicator: 'from-orange-500 to-amber-500',
        button: 'from-orange-500 to-orange-500',
    }
    const darksColor = {
        navBg: 'bg-linear-to-br from-gray-200 to-white',
        textPrimary: 'text-gray-900',
        textSecondary: 'text-gray-900',
        textSecondarySmall: 'text-gray-100',
        textHover: 'text-orange-500',
        textActive: 'text-orange-600',
        indicator: 'from-orange-500 to-amber-500',
        button: 'from-orange-500 to-orange-500',



    }
    const colors = darkMode ? darksColor : ligthstColor;
    const handleNavClick = (itemName) => {
        setActiveSection(itemName.toLowerCase());
        console.log(itemName.toLowerCase());
        setIsMenuOpen(false);
    }
    return (
        <div className='flex justify-center w-full fixed z-50 mt-6 '>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`flex items-center justify-center ${colors.navBg} backdrop-blur-lg  rounded-2xl px-6 py-4 w-[80%]  shadow-lg`}
            >

                <div className='flex items-center justify-between w-full  '>
                    <motion.a
                        href='/'
                        whileHover={{ scale: 1.05 }}
                        className='flex items-center space-x-2 '>
                        <span className={`text-xl font-bold ${colors.textPrimary}`}>Portfoilo</span>
                        <span className='text-orange-500'>.</span>
                    </motion.a>

                    <div className=' hidden lg:flex items-center sm:space-x-10'>
                        {navItems.map((item) => (
                            <a

                                key={item.name}
                                href={item.link}
                                onClick={() => handleNavClick(item.name)}
                                className='relative'>
                                <motion.span
                                    className={`font-medium transition-colors duration-300 lg:text-xl
                         ${activeSection === item.name.toLowerCase()
                                            ? colors.textActive
                                            : `${colors.textSecondary} hover:text-orange-500`
                                        }`


                                    }
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {item.name}
                                </motion.span>

                                {activeSection === item.name.toLowerCase() && (
                                    <motion.div
                                        layoutId="nav-indicator"
                                        className={`absolute -bottom-1 left-0 
                                right-0 h-0.5 linear-to-r  rounded-full
                                ${colors.indicator}`}>

                                    </motion.div>

                                )}


                            </a>
                        ))}

                    </div>

                    <div className="flex items-center space-x-2">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleDarkMode}
                            className={`  p-2 rounded-full  ${darkMode ? 'bg-gray-700'
                                : 'bg-gray-200'
                                } transition-colors `}
                            aria-label={darkMode
                                ? "Switch to Light Mode"
                                : "Switch to Dark Mode"}
                        >

                            {darkMode ? (
                                <Sun className="w-5 h-5 text-yellow-300" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-700" />
                            )}
                        </motion.button>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`hidden lg:block px-6 py-2 font-semibold 
                    rounded-full bg-linear-to-r ${colors.button}
                    text-white shadow-md hover:shadow-lg transition-shadow `}
                        >
                            Hire Me
                        </motion.a>



 <div className='flex lg:hidden items-center space-x-4 px-2'>
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} 
         `}>
                            {isMenuOpen ? (
                                <X className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
                            ) : (

                                <Menu className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
                            )}
                        </motion.button>


                    </div>




                    </div>


                   

                </div>
                {isMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`absolute top-full left-0 right-0 mt-2 lg:hidden
            ${darkMode ? 'bg-gray-900/95 text-white' : 'bg-gray-100'} `}>
                        <div className='px-4 py-3 space-y-2'>
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.link}
                                    onClick={() => handleNavClick(item.name)}
                                    className="block">
                                    <motion.div
                                        whileHover={{ x: 5 }}
                                        className={`py-3 px-4 rounded-lg text-center 
                            ${activeSection === item.name.toLowerCase()
                                                ? darkMode ? 'bg-gray-800' : 'bg-orange-50' : ''

                                            }`}
                                    >
                                        <span className={`font-medium 
                                ${activeSection === item.name.toLowerCase()
                                                ? colors.textActive
                                                : `${colors.textSecondarySmall}`
                                            }`}>

                                            {item.name}

                                        </span>

                                    </motion.div>

                                </a>
                            ))}

                            <motion.a
                                href="#contact"
                                onClick={() => setIsMenuOpen(false)}
                                whileTap={{ scale: 0.95 }}
                                className={`block mt-2 px-4 py-3 font-semibold rounded-lg bg-linear-to-r ${colors.button} text-white  shadow-md `}>
                                Hire Me

                            </motion.a>
                        </div>


                    </motion.div>







                )}



            </motion.nav>

        </div>
    )
}

export default Navbar