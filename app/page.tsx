"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Sparkles, Code2, BrainCircuit, Cloud, Database, ShieldCheck, Workflow, GraduationCap, BriefcaseBusiness, ExternalLink, Send, CheckCircle2 } from "lucide-react";

const nav = [{label:"About",href:"#about"},{label:"Skills",href:"#skills"},{label:"Projects",href:"#projects"},{label:"Experience",href:"#experience"},{label:"Certifications",href:"#certifications"},{label:"Contact",href:"#contact"}];

const skills = [
  {icon:Code2,title:"Full-Stack Development",detail:"React · Next.js · TypeScript · JavaScript · Node.js · Express · Django · Flask · Spring · REST APIs",note:"Building user-facing products and backend services."},
  {icon:BrainCircuit,title:"AI & Machine Learning",detail:"Python · Scikit-learn · PyTorch · TensorFlow · Pandas · NumPy · OpenCV · Model inference",note:"Applied ML, data preparation and explainable systems."},
  {icon:Cloud,title:"Cloud & DevOps",detail:"AWS EC2 · S3 · IAM · EKS · Docker · Kubernetes · Jenkins · GitHub Actions · Nginx",note:"Containerization, deployment workflows and automation."},
  {icon:Database,title:"Databases & Data",detail:"PostgreSQL · MySQL · MongoDB · SQL · Data preprocessing · Feature engineering",note:"Reliable persistence and data-driven applications."},
  {icon:ShieldCheck,title:"Systems & Security",detail:"TCP/IP · HTTP/HTTPS · DNS · SSH · SSL/TLS · JWT · Firewalls · Linux",note:"Understanding the systems behind modern software."},
  {icon:Workflow,title:"Engineering Practices",detail:"System Design · Microservices · Agile/Scrum · Bash · Git · Figma · Postman",note:"Structured problem-solving from design to delivery."}
];

const projects = [
  {n:"01",type:"RESEARCH / APPLIED MACHINE LEARNING",title:"Early Sepsis Prediction",desc:"An ongoing research project exploring early sepsis risk prediction from historical ICU data, with Explainable AI to make model behaviour more interpretable.",status:"ONGOING RESEARCH",stack:["Python","MIMIC-IV v3.1","Pandas","Scikit-learn","SHAP planned"],image:"/assets/sepsis-research-scene.png",className:"project-cube",details:"Working under the supervision of Dr. Davinder Paul Singh, Assistant Professor at PDEU. Current focus: dataset exploration, clinical feature preparation, prediction workflow design and model evaluation."},
  {n:"02",type:"IOT / EMBEDDED SYSTEMS",title:"Telegram Smart Door Lock",desc:"An ESP32-CAM smart doorbell prototype for visitor image capture, Telegram notifications and remote door lock control.",status:"WORKING PROTOTYPE",stack:["ESP32-CAM","Arduino C/C++","Telegram Bot API","BC547","12V Solenoid"],image:"/assets/chrome-hand.png",className:"project-hand",details:"Designed and implemented the hardware and software integration, including camera setup, Wi-Fi, Telegram commands, relay driver circuitry and power regulation."},
  {n:"03",type:"FULL-STACK / AGILE PROJECT",title:"FoodieExpress",desc:"An online food ordering and management application with customer ordering, cart flow, persistent order storage and an admin dashboard.",status:"LOCAL PROJECT",stack:["React","Node.js","Express","MongoDB","Docker Compose"],image:"/assets/chrome-folder-isolated.png",className:"project-folder",details:"Individual full-stack project. Built the customer interface, search and cart flow, order APIs, MongoDB persistence, admin order monitoring and containerized services."}
];

const certificates = [
  ["Google","IT Automation with Python","22 Feb 2026","https://coursera.org/verify/professional-cert/5H0K4VU78BM7","/assets/Google_IT_Automation.jpg"],
  ["Google","Digital Marketing & E-commerce","26 Feb 2026","https://coursera.org/verify/professional-cert/DJW2HRSDF101","/assets/Google_Digital_Marketing.jpg"],
  ["IBM","Python 101 for Data Science","02 Jul 2024","https://courses.cognitiveclass.ai/certificates/dd2e46140437499c974b4d231f98bd70","/assets/IBM_PYTHON.jpg"],
  ["IBM Skills Network","Prompt Engineering for Everyone","02 Jul 2024","https://courses.cognitiveclass.ai/certificates/fe3fe41f6bdc4b3f9e153fb581ab5fd6","/assets/IBM_Prompt_Engineering.jpg"],
  ["NPTEL · IIT Bombay","Understanding Incubation and Entrepreneurship","Oct 2025","https://nptel.ac.in/noc/E_Certificate/NPTEL25DE20S25630037310588585","/assets/NPTEL_Entrepreneurship.jpg"],
  ["EC-Council","Python for Absolute Beginners","02 Jul 2024","","/assets/EC_Council_Python.jpg"],
  ["MathWorks · PDEU · GUJCOST · IEEE SPS","Future Smart Cities: AI, Quantum Computing & 6G","08 Sep 2025","","/assets/Future_Smart_Cities_Certificate.jpg"],
  ["Google","Fundamentals of Digital Marketing","29 Jun 2024","","/assets/Google_Fundamentals.jpg"]
];

const bubbles = [
  {x:"8%",y:"18%",s:115,d:15,delay:0},{x:"82%",y:"13%",s:74,d:12,delay:2},
  {x:"90%",y:"58%",s:130,d:18,delay:1},{x:"4%",y:"72%",s:68,d:11,delay:3},
  {x:"70%",y:"82%",s:54,d:14,delay:4},{x:"45%",y:"9%",s:42,d:9,delay:1.5}
];

function GlassBubbles({className=""}:{className?:string}) {
  return <div className={`bubble-field ${className}`} aria-hidden="true">{bubbles.map((b,i)=><motion.div key={i} className="glass-bubble" style={{left:b.x,top:b.y,width:b.s,height:b.s}} animate={{y:[0,-22,0],x:[0,i%2?9:-8,0],rotate:[0,12,0]}} transition={{duration:b.d,delay:b.delay,repeat:Infinity,ease:"easeInOut"}} />)}</div>;
}

function ScrollSculpture({src,side="left",size=150}:{src:string;side?:"left"|"right";size?:number}) {
  const ref=useRef<HTMLDivElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
  const x=useTransform(scrollYProgress,[0,.5,1],side==="left"?[-75,18,92]:[75,-18,-92]);
  const y=useTransform(scrollYProgress,[0,.5,1],[95,-35,-125]);
  const rotate=useTransform(scrollYProgress,[0,.5,1],side==="left"?[-18,8,26]:[18,-8,-26]);
  const scale=useTransform(scrollYProgress,[0,.45,1],[.72,1.08,.78]);
  const opacity=useTransform(scrollYProgress,[0,.15,.5,.88,1],[0,.48,.72,.48,0]);
  return <motion.div ref={ref} className={`scroll-sculpture scroll-sculpture-${side}`} style={{width:size,height:size,x,y,rotate,scale,opacity}} aria-hidden="true">
    <Image src={src} alt="" fill sizes={`${size}px`}/>
  </motion.div>;
}

function SectionLabel({n,children}:{n:string;children:string}) {
  return <div className="section-label"><span>{n}</span><i>/</i>{children}</div>;
}

function BurstParticle({progress,angle,dist,size}:{progress:any;angle:number;dist:number;size:number}) {
  const x=useTransform(progress,[0,.20,.58],[0,Math.cos(angle)*dist,Math.cos(angle)*dist*1.75]);
  const y=useTransform(progress,[0,.20,.58],[0,Math.sin(angle)*dist,Math.sin(angle)*dist*1.75]);
  const opacity=useTransform(progress,[0,.12,.24,.40,.58],[0,0,1,.72,0]);
  const scale=useTransform(progress,[0,.14,.30,.55],[0,1,.55,0]);
  return <motion.i style={{left:"50%",top:"50%",width:size,height:size,x,y,opacity,scale}} />;
}
function ParticleBurst({progress}:{progress:any}) {
  const particles = Array.from({length:64},(_,i)=>({angle:(Math.PI*2*i)/64,dist:125+(i%8)*32,size:2.5+(i%5)*1.35}));
  return <div className="burst-layer" aria-hidden="true">{particles.map((p,i)=><BurstParticle key={i} progress={progress} angle={p.angle} dist={p.dist} size={p.size}/>)}</div>;
}

export default function Home() {
  const heroRef=useRef<HTMLElement>(null);
  const [menuOpen,setMenuOpen]=useState(false);
  const [sent,setSent]=useState(false);
  const [selectedCertificate,setSelectedCertificate]=useState<{title:string;src:string}|null>(null);
  const {scrollYProgress}=useScroll({target:heroRef,offset:["start start","end start"]});
  const smooth=useSpring(scrollYProgress,{stiffness:90,damping:24});
  const portraitScale=useTransform(smooth,[0,.2,.52],[1,1.12,.28]);
  const portraitY=useTransform(smooth,[0,.2,.52],[0,-15,-210]);
  const portraitOpacity=useTransform(smooth,[0,.12,.32,.48,.58],[1,1,.65,.18,0]);
  const portraitBlur=useTransform(smooth,[0,.2,.48,.58],[0,0,8,22]);
  const titleY=useTransform(smooth,[0,.45],[0,100]);
  const titleOpacity=useTransform(smooth,[0,.35,.52],[1,.75,0]);

  useEffect(()=>{
    // Use native smooth scrolling here to avoid CommonJS/ESM constructor
    // mismatches across Next.js bundlers. The motion system remains unchanged.
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  },[]);

  return <main>
    <div className="noise" />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="header">
      <a href="#home" className="brand">N<span>Y</span><b>.</b></a>
      <nav className="desktop-nav">{nav.map(x=><a key={x.href} href={x.href}>{x.label}</a>)}</nav>
      <a className="header-cta" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
    </header>
    {menuOpen&&<div className="mobile-menu">{nav.map(x=><a key={x.href} href={x.href} onClick={()=>setMenuOpen(false)}>{x.label}</a>)}</div>}

    <section className="hero" id="home" ref={heroRef}>
      <GlassBubbles className="hero-bubbles"/>
      <div className="hero-meta">
  <span className="hero-role">
    <i className="status-dot" />
    <span>
      END-TO-END PRODUCT ENGINEERING
      <small style={{ display: "block", marginTop: "5px", marginLeft: "-1px" }}>
        (Software Engineer | Full-Stack • AI/ML • Cloud & DevOps)
      </small>
    </span>
  </span>

  <span className="hero-location">
    <Image src="/assets/location-pin.png" alt="" width={30} height={36} />
    NEPAL <b>·</b> OPEN TO GLOBAL OPPORTUNITIES
  </span>
</div>
      <div className="hero-copy-left"><span className="eyebrow">FROM PROBLEM TO PRODUCT</span><h1>Building<br/><em>intelligent</em><br/>experiences<span>.</span></h1><p>Full-stack engineering, applied AI and cloud-native automation — connected into products people can actually use.</p><a href="#projects" className="primary-link">EXPLORE MY WORK <ArrowDown size={16}/></a></div>
      <div className="portrait-stage">
        <div className="portrait-halo"/>
        <motion.div className="portrait-frame" style={{scale:portraitScale,y:portraitY,opacity:portraitOpacity,filter:useTransform(portraitBlur,v=>`blur(${v}px)`)}}>
          <Image src="/assets/nitish-cinematic-cutout.png" alt="Cinematic portrait of Nitish Yadav" fill priority sizes="(max-width: 700px) 90vw, 650px" className="portrait-image"/>
          <div className="portrait-shade"/>
          <div className="portrait-caption"><span>THE ENGINEER</span><span>ALWAYS BUILDING ↗</span></div>
        </motion.div>
        <ParticleBurst progress={smooth}/>
        <motion.div className="floating-object obj-cube" animate={{y:[0,-18,0],rotate:[-7,4,-7]}} transition={{duration:8,repeat:Infinity,ease:"easeInOut"}}><Image src="/assets/cube-isolated.png" alt="" fill sizes="180px"/></motion.div>
        <motion.div className="floating-object obj-king" animate={{y:[0,16,0],rotate:[5,-4,5]}} transition={{duration:10,repeat:Infinity,ease:"easeInOut"}}><Image src="/assets/chess-king-isolated.png" alt="" fill sizes="150px"/></motion.div>
        <motion.div className="floating-object obj-orbs" animate={{y:[0,-16,0],rotate:[0,12,0]}} transition={{duration:7,repeat:Infinity,ease:"easeInOut"}}><Image src="/assets/blue-orbs.png" alt="" fill sizes="150px"/></motion.div>
        <motion.div className="floating-object obj-cursor" animate={{y:[0,14,0],rotate:[0,-12,0]}} transition={{duration:9,repeat:Infinity,ease:"easeInOut"}}><Image src="/assets/chrome-cursor.png" alt="" fill sizes="120px"/></motion.div>
        <motion.div className="floating-object obj-star" animate={{y:[0,-12,0],rotate:[0,20,0]}} transition={{duration:11,repeat:Infinity,ease:"easeInOut"}}><Image src="/assets/chrome-star.png" alt="" fill sizes="130px"/></motion.div>
        {Array.from({length:10},(_,i)=><motion.span key={`profile-spark-${i}`} className={`profile-sparkle profile-sparkle-${i+1}`} animate={{y:[0,-9-(i%3)*5,0],x:[0,i%2?5:-5,0],opacity:[.25,.95,.25],scale:[.75,1.18,.75],rotate:[0,45,90]}} transition={{duration:3.8+(i%4)*1.1,delay:i*.24,repeat:Infinity,ease:"easeInOut"}}>✦</motion.span>)}
        <div className="glass-chip chip-top"><Sparkles size={15}/> CURIOUS BY DESIGN</div>
        <div className="glass-chip chip-bottom"><span className="pulse-dot"/> THINK · BUILD · AUTOMATE</div>
      </div>
      <motion.div className="hero-nameplate" style={{y:titleY,opacity:titleOpacity}}>
        <span>PORTFOLIO / 2027</span><h2>Nitish <em>Yadav</em><b>.</b></h2>
      </motion.div>
      <div className="hero-foot"><span>COMPUTER SCIENCE & ENGINEERING</span><span>SCROLL TO EXPLORE <ArrowDown size={14}/></span><span>KATHMANDU, NEPAL</span></div>
      <div className="scroll-progress"><motion.i style={{scaleX:smooth}}/></div>
    </section>

    <section className="intro section-pad" id="about">
      <GlassBubbles/>
      <ScrollSculpture src="/assets/exploded-laptop.png" side="right" size={190}/>
      <ScrollSculpture src="/assets/blue-orbs.png" side="left" size={125}/>
      <SectionLabel n="01">THE MINDSET</SectionLabel>
      <div className="intro-grid">
        <motion.h2
  initial={{opacity:0,y:45}}
  whileInView={{opacity:1,y:0}}
  viewport={{once:true}}
  transition={{duration:.8}}
>
  <span className="mindset-step">
    <span className="mindset-word">Problem</span>
    <em>↓</em>
  </span>
  <span className="mindset-step">
    <span className="mindset-word">Logic</span>
    <em>↓</em>
  </span>
  <span className="mindset-step">
    <span className="mindset-word">Code</span>
    <em>↓</em>
  </span>
  <span className="mindset-impact">Impact.</span>
</motion.h2>
        <div className="intro-content">
          <p className="large-copy">I’m Nitish — a Computer Science engineer with a builder’s mindset. I turn messy problems into working code, and working code into useful, automated solutions.</p>
          <p>I’m especially interested in applied AI and data-driven systems: taking machine learning models beyond notebooks and integrating them into practical applications. I also enjoy the infrastructure behind reliable software — containers, CI/CD pipelines and cloud services.</p>
          <p>My goal is to become an end-to-end Product Engineer who connects interface design, backend architecture, intelligent models and dependable deployment into one continuous workflow.</p>
          <div className="quote-card"><span>MY WORKING PRINCIPLE</span><p>“Code with purpose, automate with precision, and never stop learning.”</p></div>
          <a className="text-link" href="https://www.linkedin.com/in/nitish-yadavvv/" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </section>

    <section className="skills section-pad" id="skills">
      <ScrollSculpture src="/assets/chess-king-isolated.png" side="right" size={145}/>
      <ScrollSculpture src="/assets/chrome-star.png" side="left" size={115}/>
      <SectionLabel n="02">TECHNICAL TOOLKIT</SectionLabel>
      <div className="section-title-row"><h2>Tools for <em>the whole stack.</em></h2><p>Skills and technologies from coursework, projects and hands-on practice.</p></div>
      <div className="skills-grid">{skills.map((s,i)=>{const Icon=s.icon;return <motion.article className="skill-card" key={s.title} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.07,duration:.6}} whileHover={{y:-8,scale:1.015}}><div className="skill-icon"><Icon size={25}/></div><span className="skill-number">0{i+1}</span><h3>{s.title}</h3><p>{s.detail}</p><small>{s.note}</small><div className="card-glow"/></motion.article>})}</div>
      <div className="language-strip"><span>PROGRAMMING</span><b>C</b><b>C++</b><b>Python</b><b>Java / J2EE</b><b>JavaScript</b><b>SQL</b></div>
    </section>

    <section className="projects section-pad" id="projects">
      <ScrollSculpture src="/assets/blue-orbs.png" side="right" size={145}/>
      <ScrollSculpture src="/assets/chrome-cursor.png" side="left" size={120}/>
      <div className="projects-bg"><GlassBubbles/></div>
      <SectionLabel n="03">SELECTED PROJECTS</SectionLabel>
      <div className="section-title-row"><h2>Curiosity, <em>made tangible.</em></h2><p>Research, prototypes and applications — each one a practical step forward.</p></div>
      <div className="project-list">{projects.map((p,i)=><motion.article className="project-card" key={p.n} initial={{opacity:0,y:55}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.75}}><div className="project-text"><div className="project-topline"><span>{p.n} / {p.type}</span><b>{p.status}</b></div><h3>{p.title}</h3><p className="project-desc">{p.desc}</p><p className="project-details">{p.details}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div><div className={`project-visual ${p.className}`}><div className="visual-glow"/><Image src={p.image} alt="" fill sizes="(max-width: 700px) 80vw, 430px"/></div><span className="project-big-number">{p.n}</span></motion.article>)}</div>
      <a href="https://github.com/NitishYadavv" target="_blank" rel="noreferrer" className="outline-link"><Github size={17}/> VIEW GITHUB PROFILE <ArrowUpRight size={16}/></a>
    </section>

    <section className="journey section-pad" id="experience">
      <ScrollSculpture src="/assets/exploded-laptop.png" side="left" size={160}/>
      <ScrollSculpture src="/assets/chrome-star.png" side="right" size={110}/>
      <SectionLabel n="04">EDUCATION & EXPERIENCE</SectionLabel>
      <div className="section-title-row"><h2>Building the <em>foundation.</em></h2><p>Academic learning, industry exposure and independent project ownership.</p></div>
      <div className="timeline">
        <article className="timeline-item"><div className="timeline-icon"><GraduationCap/></div><div className="timeline-content"><span>EDUCATION · EXPECTED 2027</span><h3>B.Tech — Computer Science & Engineering</h3><h4>Pandit Deendayal Energy University (PDEU)</h4><p>CGPA: 7.89 through Semester 6 · Semester 7 result awaited. Tuition waivers awarded for academic performance.</p><small>Relevant coursework: Data Structures & Algorithms, DBMS, Machine Learning, Artificial Intelligence, Operating Systems, Cloud Computing and Computer Networks.</small></div></article>
        <article className="timeline-item"><div className="timeline-icon"><BriefcaseBusiness/></div><div className="timeline-content"><span>INDUSTRIAL TRAINING · 25 MAY – 04 JULY 2026</span><h3>Industrial Trainee — Computer Engineering</h3><h4>Javtech Infosys Pvt. Ltd. · Sanepa, Kathmandu</h4><p>Contributed to a Flutter weather application and a PP Construction website, working on API integration, city search, responsive UI, navigation, testing, debugging and documentation.</p><small>Tools: Flutter, Dart, OpenWeatherMap API, HTML, CSS, JavaScript. React and Node.js technology familiarization.</small></div></article>
        <article className="timeline-item"><div className="timeline-icon"><Code2/></div><div className="timeline-content"><span>ADDITIONAL EXPERIENCE</span><h3>Backend Development Intern</h3><h4>Durnar Technologies · Nepal</h4><p>Additional backend development internship experience.</p></div></article>
      </div>
      <div className="education-cards"><div><span>CLASS XII · 2022</span><h4>Trinity International Secondary School</h4><p>NEB · GPA 3.13</p></div><div><span>CLASS X · 2020</span><h4>Shree Secondary School</h4><p>NEB · GPA 3.90</p></div></div>
    </section>

    <section className="certifications section-pad" id="certifications">
      <ScrollSculpture src="/assets/blue-orbs.png" side="left" size={135}/>
      <ScrollSculpture src="/assets/chess-king-isolated.png" side="right" size={130}/>
      <SectionLabel n="05">CERTIFICATIONS & LEARNING</SectionLabel>
      <div className="section-title-row"><h2>Always in <em>progress.</em></h2><p>Courses and technical programmes completed along the way.</p></div>
      <div className="cert-grid">{certificates.map((c,i)=><motion.article className="cert-card" key={c[1]} whileHover={{y:-5}} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}><div className="cert-top"><span>0{i+1}</span><span>{c[0]}</span></div>{c[4]&&<button type="button" className="cert-preview" onClick={()=>setSelectedCertificate({title:c[1],src:c[4] as string})} aria-label={`Enlarge ${c[1]} certificate`}><Image src={c[4]} alt={`${c[1]} certificate`} fill sizes="(max-width: 700px) 90vw, 280px"/><span className="cert-zoom-hint"><Sparkles size={13}/> VIEW FULL CERTIFICATE</span></button>}<h3>{c[1]}</h3><p>{c[2]}</p>{c[3]?<a href={c[3]} target="_blank" rel="noreferrer">VERIFY CREDENTIAL <ExternalLink size={13}/></a>:<span className="no-link">{c[4]?"CERTIFICATE IMAGE":"PROGRAMME DETAILS ON REQUEST"}</span>}</motion.article>)}</div>
      {selectedCertificate&&<motion.div className="certificate-lightbox" initial={{opacity:0}} animate={{opacity:1}} onClick={()=>setSelectedCertificate(null)}>
        <motion.div className="certificate-lightbox-panel" initial={{opacity:0,scale:.88,y:25}} animate={{opacity:1,scale:1,y:0}} onClick={e=>e.stopPropagation()}>
          <div className="certificate-lightbox-head"><span>{selectedCertificate.title}</span><button type="button" onClick={()=>setSelectedCertificate(null)} aria-label="Close certificate preview"><X size={19}/></button></div>
          <div className="certificate-lightbox-image"><Image src={selectedCertificate.src} alt={`${selectedCertificate.title} full certificate`} fill sizes="95vw"/></div>
          <p>Click outside the certificate or press close to return.</p>
        </motion.div>
      </motion.div>}
      
      <div className="profile-extras">
        <div><span>CAREER INTERESTS</span><p>Full-Stack Software Engineer · Product Engineer · AI / ML Engineer · DevOps / MLOps · Backend Developer</p></div>
        <div><span>OPPORTUNITIES</span><p>Seeking full-time roles and internships · Open to remote, hybrid, relocation · Kathmandu / Nepal / India</p></div>
        <div><span>LANGUAGES</span><p>English · Nepali · Hindi</p></div>
        <div><span>BEYOND THE SCREEN</span><p>Home-lab automation · Cricket · Gym · Nutrition and health tracking</p></div>
      </div>
    </section>

    <section className="contact section-pad" id="contact">
      <GlassBubbles/>
      <div className="contact-orb"><Image src="/assets/blue-orbs.png" alt="" fill sizes="250px"/></div>
      <SectionLabel n="06">LET’S BUILD SOMETHING</SectionLabel>
      <h2>Have a problem<br/>worth <em>solving?</em></h2>
      <p>I’m open to full-time roles, internships, collaborations and conversations about useful technology.</p>
      <div className="contact-actions"><a className="primary-link" href="mailto:mrnitishyadavv@gmail.com">EMAIL ME <Mail size={16}/></a><a className="outline-link" href="https://www.linkedin.com/in/nitish-yadavvv/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN <ArrowUpRight size={15}/></a><a className="outline-link" href="https://github.com/NitishYadavv" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB <ArrowUpRight size={15}/></a></div>
      <form className="contact-form" onSubmit={e=>{e.preventDefault();const f=e.currentTarget;const d=new FormData(f);const subject=encodeURIComponent(String(d.get("subject")||"Portfolio enquiry"));const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`);window.location.href=`mailto:mrnitishyadavv@gmail.com?subject=${subject}&body=${body}`;setSent(true);}}>
        <h3>Send a quick message</h3><div className="form-row"><input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Your email" required/></div><input name="subject" placeholder="Subject"/><textarea name="message" rows={4} placeholder="Tell me a little about it..." required/><button type="submit">PREPARE EMAIL <Send size={15}/></button>{sent&&<span className="form-note"><CheckCircle2 size={14}/> Your email app should open with the message prepared.</span>}</form>
      <footer className="footer"><a href="#home" className="brand">N<span>Y</span><b>.</b></a><span>© {new Date().getFullYear()} NITISH YADAV · BUILT WITH PURPOSE.</span><div><a href="mailto:mrnitishyadavv@gmail.com"><Mail/></a><a href="https://github.com/NitishYadavv" target="_blank" rel="noreferrer"><Github/></a><a href="https://www.linkedin.com/in/nitish-yadavvv/" target="_blank" rel="noreferrer"><Linkedin/></a></div></footer>
    </section>
  </main>;
}
