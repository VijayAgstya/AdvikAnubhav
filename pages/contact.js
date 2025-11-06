import Nav from '../components/Nav'
import { useState } from 'react'
export default function Contact(){
  const [status, setStatus] = useState('')
  async function handleSubmit(e){
    e.preventDefault()
    const form = new FormData(e.target)
    setStatus('Sending...')
    const FORM_ID = 'REPLACE_WITH_YOUR_FORM_ID'
    const res = await fetch(`https://formspree.io/f/${FORM_ID}`, { method: 'POST', body: form })
    if(res.ok) setStatus('Message sent — thank you!')
    else setStatus('Error sending message. Please check your Formspree ID and try again.')
  }
  return (
    <div><Nav /><main className="container"><section className="card"><h2>Contact</h2>
    <p>Write to us and we'll get back to you promptly.</p>
    <form onSubmit={handleSubmit} className="contact-form">
      <label>Name<br/><input name="name" required/></label>
      <label>Email<br/><input name="email" type="email" required/></label>
      <label>Message<br/><textarea name="message" rows="6" required/></label>
      <button type="submit" className="btn">Send Message</button>
    </form>
    <p className="status">{status}</p>
    </section></main></div>
  )
}