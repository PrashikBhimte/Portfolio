import React from 'react';
import portrait from '../assets/headshot.png';
import Projects from './Projects';

export default function Home() {
  return <>
    <section className="intro"><div><p className="field">Applied AI/ML & Python backend engineering</p>
      <h1>Prashik<br/><em>Bhimte.</em></h1>
      <p className="lead">I build Python services and put machine learning to work, from phishing detection in Chrome to audio processing on embedded devices.</p>
      <a className="action" href="#projects">Explore my work ↓</a></div>
      <figure><img src={portrait} alt="Prashik Bhimte" width="340" height="370"/><figcaption>Chandrapur, Maharashtra</figcaption></figure>
    </section>
    <Projects standalone={false}/>
    <section id="experience"><h2>Experience</h2>
      <article className="role"><time>Feb – May 2026</time><div><h3>SteepGraph Systems</h3><strong>Software Engineer Intern</strong><p>I worked on Java ETL and API-driven enterprise data migration using 3DEXPERIENCE web services.</p></div></article>
      <article className="role"><time>May – Jul 2025</time><div><h3>Suharsh Software Systems / Intentician</h3><strong>Software Development Intern</strong><p>I preprocessed sensor and audio data, extracted MFCC features and worked in C with FreeRTOS on ESP32-S3. I quantized a neural network, reducing its size by over 60%, and worked on React Native monitoring over BLE.</p></div></article>
    </section>
    <section id="education"><h2>Education & training</h2><div className="role"><time>May 2026</time><div><h3>SGGS Nanded</h3><p>B.Tech in Computer Science and Engineering.</p><p>RNXG Robotics Club member, December 2022 – May 2024. Early exposure to ROS 2.</p><p>Completed Bosscoder Advanced AI/ML and NASSCOM AI-Data Scientist: Visualizations.</p></div></div></section>
  </>;
}
