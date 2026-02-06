import { useState, useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skill from "./components/Skills"
import Projects from "./components/Projects";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

const App = () => {

  // ✅ State for Dark Mode
  const [darkMode, setDarkMode] = useState(true);

  // ✅ Run only when page loads
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
  }, []);

  useEffect(()=>{
    Aos.refresh()
  },[darkMode])

  // ✅ Dark Mode Toggle Function
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // ✅ Return JSX only
  return (
    <div
      className={
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen"
          : "bg-gradient-to-br from-gray-50 to-white min-h-screen"
      }
    >
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero darkMode={darkMode} />
      <About darkMode={darkMode}/>
      <Skill darkMode={darkMode}/>
      <Projects darkMode={darkMode}/>
      <Contacts darkMode={darkMode}/>
      <Footer darkMode={darkMode}/>
    </div>
  );
};

export default App;
