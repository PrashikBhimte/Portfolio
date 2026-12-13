import React from 'react';
import { Outlet } from 'react-router-dom';
import ContactEmail from './components/ContactEmail';
import ContactMessage from './components/ContactMessage';
import './portfolio.css';

export default function App() {
  return <div className="portfolio"><div className="sheet"><a className="skip" href="#content">Skip to content</a>
    <header><a className="brand" href="/">PB<span>.</span></a><nav aria-label="Main navigation"><a href="/projects">Projects</a><a href="/#experience">Experience</a><a href="#contact">Contact</a></nav></header>
    <main id="content"><Outlet/></main>
    <footer id="contact"><p className="field">Contact</p><h2>Get in touch</h2><p>Interested in applied AI/ML and Python backend roles in Pune and remote across India.</p>
      <div className="proof"><ContactEmail/><a href="https://linkedin.com/in/prashikbhimte29">LinkedIn ↗</a><a href="https://github.com/PrashikBhimte">GitHub ↗</a></div>
      <ContactMessage/>
      <small>Prashik Bhimte</small>
    </footer></div></div>;
}

