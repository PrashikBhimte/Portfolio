import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ContactEmail from './components/ContactEmail';
import ContactMessage from './components/ContactMessage';
import './portfolio.css';

export default function App() {
  const { pathname } = useLocation();
  const pageRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    const progress = progressRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = page.querySelectorAll('.content-section, .work, .study, .role, .credential-primary, .credential-list > article');
    let observer;

    if (!reduceMotion && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add('is-visible');
            observer.unobserve(target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' });
      items.forEach(item => observer.observe(item));
      page.classList.add('motion-ready');
    }

    let frame;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const available = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${available > 0 ? Math.min(1, window.scrollY / available) : 0})`;
      });
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      page.classList.remove('motion-ready');
    };
  }, [pathname]);

  return <div className="portfolio" ref={pageRef}><div className="scroll-progress" ref={progressRef} aria-hidden="true"/><div className="sheet"><a className="skip" href="#content">Skip to content</a>
    <header><a className="brand" href="/">PB<span>.</span></a><nav aria-label="Main navigation"><a href="/projects">Projects</a><a href="/#experience">Experience</a><a href="#contact">Contact</a></nav></header>
    <main id="content"><Outlet/></main>
    <footer id="contact"><p className="field">Contact</p><h2>Get in touch</h2><p>Interested in applied AI/ML and Python backend roles in Pune and remote across India.</p>
      <div className="proof"><ContactEmail/><a href="https://linkedin.com/in/prashikbhimte29">LinkedIn ↗</a><a href="https://github.com/PrashikBhimte">GitHub ↗</a></div>
      <ContactMessage/>
      <small>Prashik Bhimte</small>
    </footer></div></div>;
}

