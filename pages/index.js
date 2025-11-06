import Nav from '../components/Nav'
import { motion } from 'framer-motion'
export default function Home(){
  return (
    <div>
      <Nav />
      <header className="hero">
        <div className="hero-overlay">
          <motion.h1 initial={{y:-20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.7}}>Advik Anubhav</motion.h1>
          <motion.p initial={{y:10, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.2}}>Discover Villages, Experience Life.</motion.p>
          <motion.a className="cta" href="/projects" whileHover={{scale:1.03}}>Explore Pilot Projects</motion.a>
        </div>
      </header>

      <main className="container">
        <section className="intro card">
          <h2>Welcome</h2>
          <p>We help villages become welcoming, hygienic and sustainable homestay destinations that delight travelers and uplift communities. Combining professional standards from hospitality with community-first design.</p>
        </section>

        <section className="features grid">
          <div className="feature card">
            <h3>Homestay Setup</h3>
            <p>Layout, minor upgrades, and registration guidance under state schemes.</p>
          </div>
          <div className="feature card">
            <h3>Hygiene Training</h3>
            <p>Housekeeping and kitchen hygiene systems built on proven standards.</p>
          </div>
          <div className="feature card">
            <h3>Village Experiences</h3>
            <p>Design of culturally-authentic walks, food trails and craft demonstrations.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/assets/logo.png" alt="logo" />
            <div>Advik Anubhav<br/><span className="tag">Discover Villages, Experience Life.</span></div>
          </div>
          <div className="footer-contact">
            <p>📧 agstya.vijay@gmail.com</p>
            <p>📞 +91 97794 78644</p>
          </div>
        </div>
      </footer>
    </div>
  )
}