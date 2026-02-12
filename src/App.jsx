import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './styles/Navbar.css'
import HeroSection from './components/sections/HeroSection'
import { PhoneCall } from 'lucide-react'
import AboutSection from './components/sections/AboutSection'
import Skills from './components/sections/Skills.jsx'
import OurServices from './components/sections/OurServices.jsx'
import ProjectSection from './components/sections/ProjectSection.jsx'
import Contact from './components/sections/Contact.jsx'
import Footer from './components/sections/Footer.jsx'


function App() {

  const [sticky, setSticky] = useState(false)
  const [hoverIndex, setHoverIndex] = useState(null)
  const [btnNumerHover, setBtnNumberHover] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const links = [
    { name: 'Home', id: '#home' },
    { name: 'About', id: '#about' },
    { name: 'Skills', id: '#skills' },
    { name: 'Services', id: '#services' },
    { name: 'Projects', id: '#projects' },
    { name: 'Contact', id: '#contact' }
  ]



  const changeNavBar = () => {
    if (window.scrollY > 200) {
      setSticky(true)
    }
    else {
      setSticky(false)
    }

  }

  const scrollSpyFuntion = () => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 } // 60% section visible ho to active
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }

  useEffect(() => {
    scrollSpyFuntion()
    window.addEventListener('scroll', changeNavBar)
    return () => {
      window.removeEventListener("scroll", changeNavBar);
    };
  }, [])



  return (
    <>
      <section className='nav-container' style={{ backgroundColor: sticky ? 'white' : '' }}>
        <div className='nav-left'>
          <h2 style={{ color: sticky ? '#484848' : 'white' }}>WebDev</h2>
          <nav className='navbar'>
            <ul className='nav-list'>
              {
                links && links.map((link, index) => {
                  return (
                    <a
                      href={link.id}
                      onMouseOver={() => setHoverIndex(index)}
                      onMouseLeave={() => setHoverIndex(null)}
                      className='list-icon'
                      key={index}
                      style={{
                        color: (() => {
                          if (sticky) {
                            return hoverIndex === index || activeSection === link.name.toLowerCase()
                              ? "#14b789"
                              : "#484848";
                          } else {
                            return activeSection === link.name.toLowerCase() || hoverIndex === index ? "#14b789" : "white";
                          }
                        })()
                      }}>
                      {link.name}
                    </a>
                  )
                })
              }
            </ul>
          </nav>
        </div>
        <div className='nav-right'>
          <div className='phone-btn' style={{ backgroundColor: sticky ? '#14b789' : 'white', color: sticky ? 'white' : '#484848' }}><PhoneCall size={15} strokeWidth={1.5} /></div>
          <a
            className='phone-number'
            onMouseOver={() => setBtnNumberHover(true)}
            onMouseLeave={() => setBtnNumberHover(false)}
            style={{
              backgroundColor: sticky && (btnNumerHover ? '#14b789' : ''),
              color: sticky && (btnNumerHover ? 'white' : '#14b789'),
              borderColor: sticky && '#14b789'
            }}>
            0312-3274630
          </a>
        </div>
      </section>

      <main className='main-content'>
        <HeroSection />
        <AboutSection />
        <Skills />
        <OurServices />
        <ProjectSection />
        <Contact />
        <Footer />
      </main>

    </>
  )
}

export default App
