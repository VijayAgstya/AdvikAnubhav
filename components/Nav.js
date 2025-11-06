import Link from 'next/link'
export default function Nav(){{
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/"><a className="brand"><img src="/assets/logo.png" alt="Advik Anubhav" /> <span>Advik Anubhav</span></a></Link>
        <div className="links">
          <Link href="/about"><a>About</a></Link>
          <Link href="/services"><a>Services</a></Link>
          <Link href="/projects"><a>Projects</a></Link>
          <Link href="/contact"><a>Contact</a></Link>
        </div>
      </div>
    </nav>
  )
}}