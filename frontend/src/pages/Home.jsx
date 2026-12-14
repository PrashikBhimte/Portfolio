import React, { useState } from 'react';
import Projects from './Projects';

const linkedin = 'https://in.linkedin.com/in/prashikbhimte29';

export default function Home() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [allowOrbitMotion, setAllowOrbitMotion] = useState(false);
  return <>
    <section className="intro"><div><p className="field">Applied AI/ML & Python backend engineering</p>
      <h1>Prashik<br/><em>Bhimte.</em></h1>
      <p className="lead">I’m a 2026 computer science graduate who builds the path from a model or idea to a usable product: Python APIs, practical interfaces, and deployment.</p>
      <p>My work spans a phishing warning extension, ML prediction services, hospital appointment software, and on-device inference for sensor hardware.</p>
      <a className="action" href="#projects">Explore my work ↓</a></div>
      <figure className={`hero-visual${allowOrbitMotion ? ' motion-override' : ''}`} aria-label="Illustration of a Python machine learning workflow">
        <div className="visual-topline"><span><i/><i/><i/></span><span>workflow.py</span><span>01 / 03</span></div>
        <div className="visual-body orbit-visual" aria-hidden="true">
          <div className="orbit-stage">
            <div className="orbit-ring orbit-ring-outer"/>
            <div className="orbit-ring orbit-ring-inner"/>
            <div className="orbit-track"><span className="orbit-satellite"/></div>
            <div className="orbit-core"><span>PYTHON</span><strong>AI / ML</strong><small>ENGINEERING</small></div>
          </div>
          <div className="orbit-footer"><span>DATA</span><span>→</span><span>MODEL</span><span>→</span><span>DEPLOY</span></div>
        </div>
        <figcaption>Python · Machine learning · Production{prefersReducedMotion && <button className="motion-toggle" type="button" onClick={() => setAllowOrbitMotion(value => !value)}>{allowOrbitMotion ? 'Pause animation' : 'Play animation'}</button>}</figcaption>
      </figure>
    </section>

    <section id="approach" className="content-section"><p className="field">What I work with</p><h2>From model to product</h2>
      <div className="focus-grid">
        <div><h3>Applied machine learning</h3><p>Classification, model comparison, evaluation, and inference with scikit-learn, XGBoost, TensorFlow, and NLP tools.</p></div>
        <div><h3>Backend engineering</h3><p>Python services with FastAPI and Flask, REST APIs, data handling, Docker, and cloud deployment.</p></div>
        <div><h3>Interfaces & devices</h3><p>React web applications, Chrome extensions, and embedded work with ESP32-S3, BLE, and FreeRTOS.</p></div>
      </div>
    </section>

    <Projects standalone={false}/>

    <section className="content-section more-work"><p className="field">More in the archive</p><h2>Other builds worth exploring</h2>
      <div className="more-work-links"><a href="/projects#loreengine">LoreEngine ↗</a><a href="/projects#lumeide">LumeIDE ↗</a><a href="/projects#phishsentry">PhishSentry ↗</a><a href="/projects#paperless">404-server / Paperless Campus ↗</a></div>
    </section>

    <section id="experience" className="content-section"><p className="field">Professional experience</p><h2>Experience</h2>
      <article className="role"><time>Feb – May 2026</time><div><h3>SteepGraph Systems</h3><strong>Software Engineer Intern · Pune</strong><p>Developed Java data migration workflows with 3DEXPERIENCE web services for transitions across enterprise systems. Designed ETL pipelines for complex data structures, with attention to data integrity and processing speed.</p><p>Compared APIs and optimized data extraction for large-scale, high-availability deployments.</p></div></article>
      <article className="role"><time>May – Jul 2025</time><div><h3>Suharsh Software Systems / Intentician</h3><strong>Software Development Intern · Mumbai</strong><p>Contributed to software for a sensor platform spanning mobile, embedded systems, and edge AI. Worked on Android and React Native monitoring over BLE, including GATT-based communication with ESP32-S3 hardware.</p><p>Prepared sensor and audio data, extracted MFCC features, converted and quantized neural networks for on-device inference, and worked with C, FreeRTOS, and ESP-NN. Also supported backend testing during the product development cycle.</p><a href={linkedin}>Experience on LinkedIn ↗</a></div></article>
    </section>

    <section id="education" className="content-section"><p className="field">Education & continued learning</p><h2>Education and training</h2>
      <article className="role"><time>2022 – 2026</time><div><h3>SGGS Institute of Engineering and Technology, Nanded</h3><p>B.Tech in Computer Science and Engineering, completed in 2026.</p></div></article>
      <article className="role"><time>Completed 2026</time><div><h3>DSML: Data Science and Machine Learning · Bosscoder Academy</h3><p>Completed the advanced data science and machine learning course in 2026. Course completed; certificate not yet claimed.</p><a href="https://www.bosscoderacademy.com/">Bosscoder Academy ↗</a></div></article>
    </section>

    <section id="credentials" className="content-section"><p className="field">Verified learning</p><h2>Credentials</h2>
      <article className="credential-primary"><p className="field">Featured qualification · Aug 2025</p><h3>AI-Data Scientist: Visualizations, Version 3.0</h3><p><strong>Certificate of Skill Competency · IT-ITeS SSC nasscom</strong></p><p>Completed the assessment for this NSQF Level 6 qualification, focused on data visualization and communicating insights. Credential ID: <strong>CN-0870498</strong>.</p><a href={linkedin}>View on LinkedIn ↗</a></article>
      <div className="credential-list">
        <article><h3>Natural Language Processing with Deep Learning in Python</h3><p>Udemy · Dec 2024</p><a href="https://udemy-certificate.s3.amazonaws.com/pdf/UC-2acfd7fc-da1e-454a-a9ae-d2fd8a4b6866.pdf">View certificate ↗</a></article>
        <article><h3>Machine Learning A-Z: AI, Python & R</h3><p>Udemy · Jul 2024</p><a href="https://udemy-certificate.s3.amazonaws.com/pdf/UC-fe535ee3-ac2a-4b36-a0c3-c8a4c2f7b1c9.pdf">View certificate ↗</a></article>
      </div>
    </section>

    <section id="leadership" className="content-section"><p className="field">Beyond coursework</p><h2>Student leadership</h2>
      <article className="role"><time>Jan – Jul 2025</time><div><h3>SPARK · Computer Science Club</h3><p>Head of Web Development.</p></div></article>
      <article className="role"><time>Nov 2023 – Feb 2024</time><div><h3>RNXG · Rmageddon</h3><p>As web coordinator, led a team revamping the event website, including registration, schedule, and team pages. Earlier, contributed as a junior web developer and remained a club member through May 2024.</p></div></article>
      <article className="role"><time>Jan – Mar 2024</time><div><h3>Zenith Sports Event</h3><p>Web joint coordinator, working with volunteers and event organizers on web content and updates.</p><a href={linkedin}>More on LinkedIn ↗</a></div></article>
    </section>
  </>;
}
