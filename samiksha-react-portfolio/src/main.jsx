import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Menu, X, Download, Mail, MapPin, GraduationCap,
  HeartHandshake, Users, CalendarDays, Award, BookOpen, ExternalLink,
  Sparkles, ChevronRight
} from 'lucide-react';
import './styles.css';

const leadership = [
  {
    role: 'President', group: 'Health Occupations Students of America (HOSA)',
    period: '2025 – 2026 · Grade 12', hours: '140+ hours',
    points: [
      'Led planning and coordination for the chapter Fall Festival, overseeing event logistics, volunteer roles, and activities.',
      'Introduced ideas to strengthen member engagement, outreach, and participation.',
      'Attended the HOSA Fall Leadership Conference and applied new strategies to chapter initiatives.',
      'Collaborated with members, school staff, and community partners to support successful events.'
    ]
  },
  {
    role: 'Treasurer & Senior Class Reporter', group: 'Student Council',
    period: '2025 – 2026 · Grade 12', hours: '62+ hours',
    points: [
      'Managed financial records, tracked deposits and withdrawals, and maintained accurate ledgers.',
      'Monitored account balances and shared budget updates to support event planning.',
      'Captured senior events and milestones and curated content for the Forney 2026 Instagram.',
      'Collaborated with council members to promote school-wide events and student participation.'
    ]
  },
  {
    role: 'Secretary & Junior Class Vice President', group: 'Student Council',
    period: '2024 – 2025 · Grade 11', hours: '62 hours',
    points: [
      'Recorded meeting minutes, attendance, agendas, and action items to keep members informed.',
      'Shared meeting notes with absent members and supported clear communication.',
      'Helped develop fundraising ideas and class activities with fellow student officers.',
      'Gathered student feedback and represented class needs in council discussions.'
    ]
  }
];

const service = [
  { title: 'STEAM Camps', meta: 'Camp Counselor · Summer 2024–2025 · 100+ hours', desc: 'Supported hands-on learning in science, technology, arts, and mathematics. Helped guide baking and science activities, explained basic concepts, and encouraged creativity and collaboration.' },
  { title: 'Adopt-a-Highway Cleanups', meta: 'Volunteer · 2024–2025 · 20+ hours', desc: 'Helped organize student cleanup events through Student Council and recruited volunteers. Each cleanup collected approximately 10–12 large bags of litter.' },
  { title: 'Homecoming Hallway Decorations', meta: 'Volunteer · 2023–2025 · 50+ hours', desc: 'Collaborated with Student Council to design and decorate school hallways for annual themes. Earned first place in the hallway decoration contest in three consecutive years.' },
  { title: 'Community Thrift Store Fundraiser', meta: 'Volunteer · 2024–2025 · 20+ hours', desc: 'Proposed a community-wide thrift store fundraiser, partnered with a neighboring high school, and coordinated donations and local-business support.' },
  { title: 'Girls on the Run DFW 5K', meta: 'Volunteer · 2024–2025 · 30 hours', desc: 'Encouraged young runners, distributed water and snacks, supported event setup, and helped create a positive race-day environment.' }
];

const clubs = [
  { name: 'National Honor Society', detail: 'General Member · 2024–2026', desc: 'Supported 5+ school blood drives, community outreach, and local elementary school events.' },
  { name: 'HOSA', detail: 'Member from Grade 10 · President in Grade 12', desc: 'Participated in chapter events, leadership activities, and conference learning.' },
  { name: 'Student Council', detail: 'Leadership roles · Grades 10–12', desc: 'Contributed to school events, fundraising, student communications, and community service.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  const nav = [['About','about'],['Leadership','leadership'],['Experience','experience'],['Activities','activities'],['Resume','resume']];
  return (
    <div>
      <header className="topbar">
        <a className="brand" href="#home" onClick={close}>SN<span>.</span></a>
        <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label,id]) => <a key={id} href={'#'+id} onClick={close}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={close}>Get in touch <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line"/> STUDENT LEADER · COMMUNITY VOLUNTEER</div>
              <h1>Samiksha<br/><em>Natarajan.</em></h1>
              <p className="hero-lede">Curious by nature. Driven by service.<br/>Committed to making a meaningful impact.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#about">Explore my profile <ArrowUpRight size={17}/></a>
                <a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <Download size={16}/></a>
              </div>
              <div className="hero-meta">
                <span><MapPin size={15}/> Forney, Texas</span>
                <span><GraduationCap size={16}/> UT Dallas · Pre-Med</span>
              </div>
            </div>
            <div className="hero-art" aria-label="Decorative initials graphic">
              <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
              <div className="art-card">
                <div className="art-top"><span>PORTFOLIO / 2026</span><Sparkles size={17}/></div>
                <div className="monogram">S<span>N</span></div>
                <div className="art-bottom"><span>LEADERSHIP</span><span>+ SERVICE</span><span>GROWTH</span></div>
              </div>
              <div className="floating-note"><HeartHandshake size={18}/><span>Lead with<br/>purpose</span></div>
              <div className="hero-index">01 — 05</div>
            </div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><div className="scroll-line"/></div>
        </section>

        <section className="intro section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="intro-content">
            <h2>Learning, leading,<br/><em>and giving back.</em></h2>
            <div className="intro-text">
              <p className="large-copy">I’m an undergraduate student at The University of Texas at Dallas, pursuing a pre-medical pathway while building on a foundation of leadership and community service.</p>
              <p>Through student organizations and volunteer work, I’ve developed a foundation in organization, communication, teamwork, and event coordination. I enjoy bringing people together around a shared goal and creating experiences that make a positive difference.</p>
              <p>As I begin my college journey, I’m continuing to explore the sciences, seek meaningful experiences, and prepare for a future in medicine. I’m especially interested in combining curiosity, compassion, and service to help others.</p>
            </div>
          </div>
          <div className="education-strip education-stack">
            <div className="edu-icon"><GraduationCap size={24}/></div>
            <div className="education-record current-education"><span className="mini-label">CURRENT EDUCATION</span><strong>The University of Texas at Dallas</strong><span>Undergraduate Student · Pre-Medical Pathway</span><span>Richardson, Texas · 2026–Present</span></div>
            <div className="education-record previous-education"><span className="mini-label">PREVIOUS EDUCATION</span><strong>Forney High School</strong><span>Forney, Texas · 2022–2026</span><span>Graduated May 22, 2026</span></div>
          </div>
        </section>

        <section className="numbers-band">
          <div className="number-item"><strong>140<span>+</span></strong><small>HOSA leadership hours</small></div>
          <div className="number-item"><strong>100<span>+</span></strong><small>STEAM camp hours</small></div>
          <div className="number-item"><strong>5<span>+</span></strong><small>School blood drives supported</small></div>
          <div className="number-item"><strong>3<span>×</span></strong><small>Homecoming contest wins</small></div>
        </section>

        <section className="section leadership-section" id="leadership">
          <div className="section-kicker">02 / LEADERSHIP</div>
          <div className="section-heading"><h2>Taking initiative.<br/><em>Creating momentum.</em></h2><p>Leadership has taught me to listen, organize, communicate, and turn ideas into action.</p></div>
          <div className="timeline">
            {leadership.map((item,i) => <article className="timeline-item" key={item.role}>
              <div className="timeline-marker">{String(i+1).padStart(2,'0')}</div>
              <div className="timeline-main">
                <div className="timeline-top"><div><div className="role-label">{item.role}</div><h3>{item.group}</h3></div><span className="hours-pill">{item.hours}</span></div>
                <div className="timeline-period"><CalendarDays size={14}/>{item.period}</div>
                <ul>{item.points.map(p=><li key={p}>{p}</li>)}</ul>
              </div>
            </article>)}
          </div>
        </section>

        <section className="experience-section section" id="experience">
          <div className="section-kicker">03 / COMMUNITY EXPERIENCE</div>
          <div className="section-heading"><h2>Service that<br/><em>brings people together.</em></h2><p>Volunteering has given me opportunities to encourage others, support learning, and strengthen my community.</p></div>
          <div className="service-grid">
            {service.map((item,i)=><article className="service-card" key={item.title}>
              <div className="service-number">0{i+1}</div><h3>{item.title}</h3><div className="service-meta">{item.meta}</div><p>{item.desc}</p>
            </article>)}
          </div>
        </section>

        <section className="section activities-section" id="activities">
          <div className="section-kicker">04 / CLUBS & ORGANIZATIONS</div>
          <div className="section-heading"><h2>Showing up.<br/><em>Getting involved.</em></h2><p>Being part of student organizations has helped me grow as a teammate and contribute to causes beyond the classroom.</p></div>
          <div className="club-list">
            {clubs.map((club,i)=><div className="club-row" key={club.name}><div className="club-count">0{i+1}</div><div className="club-title"><h3>{club.name}</h3><span>{club.detail}</span></div><p>{club.desc}</p><ChevronRight className="club-arrow"/></div>)}
          </div>
        </section>

        <section className="resume-section" id="resume">
          <div className="resume-inner">
            <div className="section-kicker light">05 / RESUME</div>
            <div className="resume-content"><div><h2>A closer look at<br/><em>my experience.</em></h2><p>Explore my resume for a concise overview of my education, leadership roles, and community involvement.</p></div>
              <a className="btn btn-light" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={18}/> Download resume <ArrowUpRight size={17}/></a>
            </div>
            <div className="resume-foot"><span>SAMIKSHA NATARAJAN</span><span>FORNEY, TEXAS · CLASS OF 2026</span></div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="section-kicker">LET’S CONNECT</div>
          <div className="contact-content"><h2>Good things start<br/><em>with a conversation.</em></h2><div><p>For opportunities, collaboration, or professional inquiries, feel free to reach out.</p><a className="contact-email" href="mailto:samikshanatarajan05@gmail.com">samikshanatarajan05@gmail.com <ArrowUpRight size={18}/></a><div className="location-line"><MapPin size={15}/> Forney, Texas</div></div></div>
        </section>
      </main>
      <footer><a className="brand" href="#home">SN<span>.</span></a><span>© 2026 Samiksha Natarajan</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
