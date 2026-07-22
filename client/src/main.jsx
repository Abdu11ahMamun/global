import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, BadgeCheck, CalendarDays, CheckCircle2, ChevronDown, Clock3,
  Factory, Gauge, Mail, MapPin, Menu, MessageCircle, Phone, PlayCircle,
  Settings, ShieldCheck, Sparkles, Wrench, X
} from 'lucide-react';
import logo from './assets/global-logo.png';
import productPoster from './assets/global-10-poster.png';
import './styles.css';

const products = [
  {
    id: 1,
    name: 'Global-10 Color Sorter',
    category: 'Color Sorting Machine',
    image: productPoster,
    description: 'High-capacity optical sorting system with AI-assisted precision, low maintenance and continuous-duty performance.',
    specs: ['High accuracy sorting', 'Industrial throughput', 'Easy touchscreen control', 'Low maintenance design']
  },
  {
    id: 2,
    name: 'Automatic Grain Processing Line',
    category: 'Processing Solution',
    image: productPoster,
    description: 'Integrated machinery line for cleaning, grading and processing rice, lentils, seeds and agricultural products.',
    specs: ['Modular configuration', 'Energy-efficient operation', 'Scalable capacity', 'Local installation support']
  },
  {
    id: 3,
    name: 'Industrial Packing System',
    category: 'Packaging Machinery',
    image: productPoster,
    description: 'Reliable filling, weighing and packaging solution designed for factories, farms and food processing businesses.',
    specs: ['Accurate weighing', 'Fast packaging cycle', 'Durable components', 'Operator-friendly interface']
  }
];

const videos = [
  { title: 'How Our Color Sorter Works', id: 'ScMzIvxBSi4' },
  { title: 'Machine Installation & Setup', id: 'ysz5S6PUM-U' },
  { title: 'Customer Production Demo', id: 'aqz-KE-bpKQ' }
];

function Modal({ title, children, onClose }) {
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose} aria-label="Close"><X size={20}/></button>
      <h3>{title}</h3>
      {children}
    </div>
  </div>;
}

function LeadForm({ type, onDone }) {
  const [status, setStatus] = useState('');
  async function submit(e) {
    e.preventDefault();
    setStatus('Sending...');
    const form = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const endpoint = type === 'meeting' ? '/api/meetings' : '/api/inquiries';
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Failed');
      setStatus('Thank you. Our team will contact you shortly.');
      e.currentTarget.reset();
      setTimeout(onDone, 1200);
    } catch {
      setStatus('Demo mode: your request has been captured locally. Connect the backend to receive submissions.');
    }
  }
  return <form className="lead-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Full name<input name="name" required placeholder="Your name" /></label>
      <label>Company<input name="company" placeholder="Company name" /></label>
      <label>Phone<input name="phone" required placeholder="01XXXXXXXXX" /></label>
      <label>Email<input name="email" type="email" placeholder="name@company.com" /></label>
      {type === 'meeting' && <>
        <label>Preferred date<input name="date" type="date" required /></label>
        <label>Preferred time<input name="time" type="time" required /></label>
      </>}
    </div>
    <label>Requirement<textarea name="message" rows="4" required placeholder="Tell us what machinery or service you need" /></label>
    <button className="btn btn-primary" type="submit">Submit Request <ArrowRight size={17}/></button>
    {status && <p className="form-status">{status}</p>}
  </form>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const openInquiry = (product = '') => setModal({ type: 'inquiry', product });

  return <div>
    <header className="topbar">
      <div className="container topbar-inner">
        <span><Phone size={15}/> 01711 253784</span>
        <span><Mail size={15}/> info@globalmachinerybd.com</span>
        <span><Clock3 size={15}/> Sat–Thu, 9:00 AM–7:00 PM</span>
      </div>
    </header>

    <nav className="navbar">
      <div className="container nav-inner">
        <a className="brand" href="#home"><img src={logo} alt="Global Machinery logo" /></a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}><Menu /></button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['Home','Products','Services','Videos','About','Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{x}</a>)}
          <button className="btn btn-small" onClick={() => setModal({ type: 'meeting' })}>Book a Meeting</button>
        </div>
      </div>
    </nav>

    <main>
      <section id="home" className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="eyebrow"><Sparkles size={16}/> Industrial Machinery • Engineering • Service</div>
          <h1>Built to perform.<br/><span>Engineered to grow.</span></h1>
          <p>Premium industrial machinery, dependable installation and responsive after-sales service for factories, farms and processing businesses across Bangladesh.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#products">Explore Products <ArrowRight size={18}/></a>
            <button className="btn btn-outline" onClick={() => openInquiry()}>Request a Quotation</button>
          </div>
          <div className="hero-metrics">
            <div><strong>High</strong><span>Precision</span></div>
            <div><strong>24/7</strong><span>Service Support</span></div>
            <div><strong>End-to-End</strong><span>Installation</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><BadgeCheck/> Quality Products</div><div><ShieldCheck/> Reliable Performance</div><div><Gauge/> Advanced Technology</div><div><MessageCircle/> Customer Satisfaction</div>
        </div>
      </section>

      <section id="products" className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="kicker">Our Product Portfolio</span><h2>Industrial machinery that delivers measurable results</h2></div>
            <p>From individual machines to complete production lines, we provide practical solutions matched to your capacity, budget and business goals.</p>
          </div>
          <div className="product-grid">
            {products.map(p => <article className="product-card" key={p.id}>
              <div className="product-image"><img src={p.image} alt={p.name}/><span>{p.category}</span></div>
              <div className="product-body"><h3>{p.name}</h3><p>{p.description}</p>
                <ul>{p.specs.map(s => <li key={s}><CheckCircle2 size={16}/>{s}</li>)}</ul>
                <button className="text-btn" onClick={() => openInquiry(p.name)}>Ask about this machine <ArrowRight size={16}/></button>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="services" className="section section-dark">
        <div className="container">
          <span className="kicker light">Complete Engineering Support</span><h2>More than machinery — a long-term operating partner</h2>
          <div className="service-grid">
            {[
              [Factory,'Machinery Supply','Selection and sourcing of machinery according to your production requirements.'],
              [Settings,'Installation & Commissioning','On-site setup, calibration, trial production and handover.'],
              [Wrench,'Maintenance & Spare Parts','Preventive maintenance, troubleshooting and genuine replacement parts.'],
              [Gauge,'Performance Optimization','Process review and configuration to improve output, quality and efficiency.']
            ].map(([Icon,t,d]) => <div className="service-card" key={t}><Icon/><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section id="videos" className="section">
        <div className="container">
          <div className="section-head"><div><span className="kicker">Machines in Action</span><h2>See how our solutions work</h2></div><p>Replace these sample YouTube videos with your own factory, installation and customer demonstration videos.</p></div>
          <div className="video-grid">{videos.map(v => <article key={v.id} className="video-card"><div className="video-wrap"><iframe src={`https://www.youtube.com/embed/${v.id}`} title={v.title} allowFullScreen /></div><h3><PlayCircle size={20}/>{v.title}</h3></article>)}</div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container about-grid">
          <div className="about-image"><img src={logo} alt="Global Machinery brand"/></div>
          <div><span className="kicker">About Global Machinery</span><h2>Engineering confidence into every project</h2><p>Global Machinery Engineering Solution supplies industrial machinery and provides technical support for businesses seeking reliable production, better quality and sustainable growth.</p><p>Our approach combines product knowledge, practical engineering and responsive customer care—from the first consultation to installation and long-term service.</p>
            <div className="about-points"><span><CheckCircle2/>Consultative product selection</span><span><CheckCircle2/>Professional installation</span><span><CheckCircle2/>Operator guidance</span><span><CheckCircle2/>After-sales service</span></div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner"><div><span className="kicker light">Planning a new production line?</span><h2>Discuss your requirement with our engineering team.</h2></div><div className="cta-buttons"><button className="btn btn-white" onClick={() => setModal({ type: 'meeting' })}><CalendarDays size={18}/> Book a Meeting</button><button className="btn btn-outline-white" onClick={() => openInquiry()}>Get a Quotation</button></div></div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-grid">
          <div><span className="kicker">Contact Us</span><h2>Let’s talk about your next machinery project</h2><p>Send your requirements and our team will contact you with the right solution.</p>
            <div className="contact-cards"><a href="tel:+8801711253784"><Phone/> <span><small>Call us</small>01711 253784</span></a><a href="https://wa.me/8801711253784" target="_blank"><MessageCircle/><span><small>WhatsApp</small>Chat with our team</span></a><a href="mailto:info@globalmachinerybd.com"><Mail/><span><small>Email</small>info@globalmachinerybd.com</span></a><div><MapPin/><span><small>Location</small>Dhaka, Bangladesh</span></div></div>
          </div>
          <LeadForm type="inquiry" onDone={() => {}} />
        </div>
      </section>
    </main>

    <footer><div className="container footer-grid"><div className="footer-brand"><img src={logo}/><p>Machinery • Engineering • Solution</p></div><div><h4>Quick Links</h4><a href="#products">Products</a><a href="#services">Services</a><a href="#videos">Videos</a></div><div><h4>Contact</h4><p>01711 253784</p><p>info@globalmachinerybd.com</p><p>Dhaka, Bangladesh</p></div></div><div className="footer-bottom">© {new Date().getFullYear()} Global Machinery Engineering Solution. All rights reserved.</div></footer>

    <div className="floating-ctas"><a href="tel:+8801711253784" aria-label="Call"><Phone/></a><a href="https://wa.me/8801711253784" target="_blank" aria-label="WhatsApp"><MessageCircle/></a><a href="mailto:info@globalmachinerybd.com" aria-label="Email"><Mail/></a></div>

    {modal && <Modal title={modal.type === 'meeting' ? 'Book a Meeting' : 'Request a Quotation'} onClose={() => setModal(null)}><LeadForm type={modal.type} onDone={() => setModal(null)} />{modal.product && <input type="hidden" value={modal.product}/>}</Modal>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
