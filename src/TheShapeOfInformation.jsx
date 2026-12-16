import React from 'react';
import { ArrowLeft, ArrowUpRight, ArrowDown } from 'lucide-react';
import './shape-of-information.css';

const sections = [
  { number: '01', title: 'The challenge', copy: 'How might complex information become easier to understand, navigate and remember? This project explores the role of structure, hierarchy and visual storytelling in making information feel intuitive.' },
  { number: '02', title: 'Finding the structure', copy: 'The work begins by looking at the content itself: what matters most, how ideas connect, and what a reader needs to notice first. A clear information architecture gives every element a purpose.' },
  { number: '03', title: 'Building the visual language', copy: 'Typography, spacing, colour and imagery work together as a consistent visual system. Repetition creates familiarity; contrast creates emphasis; and thoughtful pacing gives the reader room to explore.' },
  { number: '04', title: 'The outcome', copy: 'A considered editorial experience that turns information into a visual journey — balancing clarity with character, and detail with an accessible overall story.' },
];

export default function TheShapeOfInformation() {
  return <main className="shape-page">
    <header className="shape-nav">
      <a className="shape-back" href="/"><ArrowLeft size={16}/> <span>BACK TO PORTFOLIO</span></a>
      <span className="shape-index">SELECTED WORK / 02</span>
    </header>
    <section className="shape-hero">
      <div className="shape-hero-copy">
        <span className="shape-eyebrow">EDITORIAL · INFORMATION DESIGN · 2025</span>
        <h1>The shape<br/>of <em>information.</em></h1>
        <p className="shape-deck">Giving ideas a visual form. Exploring how thoughtful structure and visual hierarchy can make complex information clear, engaging and meaningful.</p>
        <a className="shape-scroll" href="#overview">EXPLORE THE PROJECT <ArrowDown size={15}/></a>
      </div>
      <div className="shape-hero-image">
        <img src="https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1800&q=90" alt="Editorial and digital information design displayed across devices"/>
        <span>01 — 04 / PROJECT OVERVIEW</span>
      </div>
    </section>
    <section className="shape-overview" id="overview">
      <div><span className="shape-eyebrow">A DESIGN STUDY / 2025</span><h2>Information is not just something we read. It is something we <em>experience.</em></h2></div>
      <div className="shape-overview-copy"><p>Good information design helps people see relationships, understand context and find their way through complexity. This project looks at the meeting point of editorial thinking and visual communication.</p><p className="shape-meta"><span>DISCIPLINE</span>Editorial · Information design</p><p className="shape-meta"><span>YEAR</span>2025</p></div>
    </section>
    <section className="shape-chapters">
      {sections.map((item) => <article className="shape-chapter" key={item.number}><span className="shape-chapter-no">{item.number}</span><div><h2>{item.title}</h2><p>{item.copy}</p></div><span className="shape-chapter-mark"><ArrowUpRight size={20}/></span></article>)}
    </section>
    <section className="shape-closing"><span className="shape-eyebrow">THE SHAPE OF INFORMATION / 2025</span><h2>Clarity is a<br/><em>creative act.</em></h2><a href="/" className="shape-back-bottom"><ArrowLeft size={16}/> BACK TO ALL PROJECTS</a></section>
    <footer className="shape-footer"><span>DEBANJAN SINHA · SELECTED WORK</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
