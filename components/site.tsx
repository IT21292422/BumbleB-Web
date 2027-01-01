 "use client";
import DynamicLogo from "./dynamic-logo";
import {useEffect,useState,useRef} from "react";
import AppearanceControls from "./appearance-controls";
import {ArrowDownRight,ArrowUpRight,Sun,Moon,Menu,X,Cpu,CircuitBoard,Code2,ScanEye,Layers3,Wrench,Cog,Building2,Workflow,ShieldCheck} from "lucide-react";

const capabilities=[
 {n:"01",icon:CircuitBoard,title:"Advanced hardware",desc:"Research, design and engineering for electronic devices, embedded platforms and technology-based hardware."},
 {n:"02",icon:Cpu,title:"Embedded systems",desc:"Embedded electronics, control systems and connected technologies developed for practical applications."},
 {n:"03",icon:Code2,title:"Software & digital",desc:"Software, applications, IT systems and digital platforms shaped around business and user needs."},
 {n:"04",icon:ScanEye,title:"Research & development",desc:"Research, experimentation, innovation and engineering that move ideas toward practical solutions."},
 {n:"05",icon:Layers3,title:"System integration",desc:"Installation, integration and implementation across hardware, software and digital components."},
 {n:"06",icon:Wrench,title:"Technical services",desc:"Maintenance, support and consultancy to help technology solutions remain useful over time."},
 {n:"07",icon:Building2,title:"Enterprise applications",desc:"Business-critical applications, integrations and ongoing software maintenance for growing organisations."}
];
const steps=[
 ["01","Explore","Understand the challenge, research the possibilities and define a technical direction."],
 ["02","Engineer","Design the hardware, software and system architecture around the intended application."],
 ["03","Integrate","Bring components together and validate how the complete system works."],
 ["04","Evolve","Support, refine and improve solutions as requirements and technology develop."]
];
export default function Site(){
 const [theme,setTheme]=useState<"light"|"dark">("light"),[open,setOpen]=useState(false);
 const logoClicks=useRef(0); const logoClickTime=useRef(0);
 const handleBrandClick=()=>{const now=Date.now();logoClicks.current=now-logoClickTime.current<2200?logoClicks.current+1:1;logoClickTime.current=now;if(logoClicks.current>=5){logoClicks.current=0;window.dispatchEvent(new Event("rovaforge:open-accent-picker"));}};
 useEffect(()=>{const saved=localStorage.getItem("rf-theme");const pref=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";setTheme(saved==="light"||saved==="dark"?saved:pref)},[]);
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("rf-theme",theme)},[theme]);
 const close=()=>setOpen(false);
 return <main>
  <header className="header">
   <a href="#top" className="brand" onClick={handleBrandClick} aria-label="RovaForge home — click five times for appearance settings"><DynamicLogo className="wordmark-light-container" src="/images/rovaforge-wordmark.png" maskSrc="/images/rovaforge-wordmark-accent-mask.png" alt="RovaForge" width={300} height={100} priority/><DynamicLogo className="wordmark-dark-container" src="/images/rovaforge-wordmark-dark.png" maskSrc="/images/rovaforge-wordmark-dark-accent-mask.png" alt="" width={300} height={100} priority/></a>
   <nav className={open?"nav nav-open":"nav"}><a href="#capabilities" onClick={close}>Capabilities</a><a href="#approach" onClick={close}>Approach</a><a href="#company" onClick={close}>Company</a><a href="/contact/#schedule" onClick={close}>Schedule a call</a><a className="nav-cta" href="/contact/" onClick={close}>Contact us <ArrowUpRight size={15}/></a></nav>
   <div className="header-tools"><button className="icon-btn" onClick={()=>setTheme(theme==="dark"?"light":"dark")} aria-label="Toggle theme">{theme==="dark"?<Sun size={17}/>:<Moon size={17}/>}</button><button className="icon-btn mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X size={20}/>:<Menu size={20}/>}</button></div>
  </header>
  <section className="hero" id="top">
   <div className="grid-bg"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/>
   <div className="hero-copy">
    <div className="eyebrow"><i/> ENGINEERING · TECHNOLOGY · INNOVATION</div>
    <h1>ENGINEERING<br/><span>WHAT COMES</span><br/>NEXT<span className="red">.</span></h1>
    <p>We research, design and develop technology solutions across advanced hardware, embedded systems, software and digital engineering.</p>
    <div className="hero-links"><a className="button" href="#capabilities">Explore capabilities <ArrowUpRight size={17}/></a><a className="plain-link" href="#company">Discover RovaForge <ArrowDownRight size={16}/></a></div>
    <div className="hero-foot"><span><b/> BUILT FOR REAL-WORLD APPLICATIONS</span><span className="red">RF / 001</span></div>
   </div>
   <div className="hero-emblem"><div className="glow"/><DynamicLogo className="logo-dark-container" src="/images/arf-dark.png" maskSrc="/images/arf-dark-accent-mask.png" alt="RovaForge ARF emblem" width={620} height={620} priority/><DynamicLogo className="logo-light-container" src="/images/arf-light.png" maskSrc="/images/arf-light-accent-mask.png" alt="RovaForge ARF emblem" width={620} height={620} priority/><small>ROVAFORGE <b>—</b> TECHNOLOGY IN MOTION</small></div>
   <a className="scroll" href="#intro">SCROLL TO EXPLORE <span/></a>
  </section>
  <section className="intro section" id="intro">
   <div className="kicker">01 / OUR PURPOSE</div>
   <div className="intro-grid"><h2>IDEAS INTO SYSTEMS.<br/><em>SYSTEMS INTO IMPACT.</em></h2><div><p>RovaForge is a technology and engineering company focused on turning complex challenges into practical, integrated solutions.</p><p>From the first research question to design, development and implementation, we bring disciplines together to make technology useful.</p></div></div>
   <div className="discipline"><span>RESEARCH</span><span>DESIGN</span><span>DEVELOPMENT</span><span>INTEGRATION</span></div>
  </section>
  <section className="section capabilities" id="capabilities">
   <div className="section-heading"><div><div className="kicker">02 / WHAT WE DO</div><h2>TECHNOLOGY,<br/><em>ENGINEERED.</em></h2></div><p>A connected range of capabilities for building, integrating and supporting technology-based solutions.</p></div>
   <div className="cap-grid">{capabilities.map(c=>{const Icon=c.icon;return <article className="cap-card" key={c.n}><div className="cap-top"><span>{c.n}</span><Icon size={22}/></div><h3>{c.title}</h3><p>{c.desc}</p><div className="card-rule"/></article>})}</div>
  </section>
  <section className="enterprise section" id="enterprise">
   <div className="enterprise-heading"><div className="kicker">02A / ENTERPRISE SOFTWARE</div><h2>APPLICATIONS THAT<br/><em>KEEP BUSINESS MOVING.</em></h2><p>RovaForge develops, modernises and maintains enterprise applications that support day-to-day operations, connect business systems and scale with changing requirements.</p><a className="outline-button" href="/contact/">Discuss an enterprise project <ArrowUpRight size={16}/></a></div>
   <div className="enterprise-services">
    <article><Building2 size={23}/><div><h3>Enterprise application development</h3><p>Custom business platforms, internal portals, workflow systems, dashboards and tailored web applications.</p></div></article>
    <article><Workflow size={23}/><div><h3>Integration & modernisation</h3><p>API development, database integration, system interoperability and practical modernisation of existing applications.</p></div></article>
    <article><ShieldCheck size={23}/><div><h3>Maintenance & application support</h3><p>Ongoing enhancements, bug fixes, performance improvements, security updates and technical support.</p></div></article>
   </div>
  </section>
  <section className="feature">
   <div className="feature-art"><div className="rings"/><div className="cross x1"/><div className="cross x2"/><div className="core"><Cog size={72} strokeWidth={.8}/></div><small>ENGINEERING / SYSTEMS / 001</small></div>
   <div className="feature-copy"><div className="kicker">AN INTEGRATED MINDSET</div><h2>BUILT ACROSS<br/><em>DISCIPLINES.</em></h2><p>Hardware and software are stronger when they are designed to work together. We approach engineering as a connected process — bringing research, electronics, embedded systems and digital technologies into one coherent solution.</p><a className="outline-button" href="#approach">Our approach <ArrowUpRight size={16}/></a></div>
  </section>
  <section className="section approach" id="approach">
   <div className="section-heading"><div><div className="kicker">03 / HOW WE WORK</div><h2>FROM CONCEPT<br/><em>TO CAPABILITY.</em></h2></div><p>A considered engineering process that keeps the application, system and end result in focus.</p></div>
   <div className="steps">{steps.map(([n,t,d])=><article className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={20}/></article>)}</div>
  </section>
  <section className="section company" id="company">
   <div className="company-stamp"><DynamicLogo className="logo-dark-container" src="/images/arf-dark.png" maskSrc="/images/arf-dark-accent-mask.png" alt="" width={180} height={180}/><DynamicLogo className="logo-light-container" src="/images/arf-light.png" maskSrc="/images/arf-light-accent-mask.png" alt="" width={180} height={180}/><small>ROVAFORGE / SRI LANKA</small></div>
   <div className="company-copy"><div className="kicker">04 / THE COMPANY</div><h2>CURIOSITY TO CREATE.<br/><em>DISCIPLINE TO DELIVER.</em></h2><p>ROVAFORGE (PRIVATE) LIMITED is established to pursue research and development, innovation, design and engineering in advanced hardware, software, information technology systems and digital technologies.</p><p>Our work is guided by a practical belief: meaningful technology is not just an idea — it is a system designed, developed and brought into use.</p><div className="tags"><span>R&D</span><span>ENGINEERING</span><span>DIGITAL TECHNOLOGY</span><span>TECHNICAL SERVICES</span></div></div>
  </section>
  <section className="contact" id="contact"><div className="grid-bg"/><div className="kicker">05 / START A CONVERSATION</div><h2>HAVE A CHALLENGE<br/>WORTH <em>ENGINEERING?</em></h2><p>Tell us what you are working on. Let&apos;s explore what can be built together.</p><a className="button" href="/contact/">Contact RovaForge <ArrowUpRight size={17}/></a><div className="contact-foot"><span>ROVAFORGE (PRIVATE) LIMITED</span><span>ENGINEERING WHAT COMES NEXT.</span></div></section>
  <footer className="footer"><a href="#top"><DynamicLogo className="wordmark-light-container" src="/images/rovaforge-wordmark.png" maskSrc="/images/rovaforge-wordmark-accent-mask.png" alt="RovaForge" width={220} height={74}/><DynamicLogo className="wordmark-dark-container" src="/images/rovaforge-wordmark-dark.png" maskSrc="/images/rovaforge-wordmark-dark-accent-mask.png" alt="" width={220} height={74}/></a><span>© {new Date().getFullYear()} RovaForge (Private) Limited. All rights reserved.</span><a href="#top">BACK TO TOP ↑</a></footer>
  <AppearanceControls />
 </main>
}
