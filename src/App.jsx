import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

export default function App() {
  useEffect(() => {
    // Existing website interactions retained from the approved HTML version.
    const run = () => {
      
      document.getElementById('year').textContent=new Date().getFullYear();
      const nav=document.getElementById('navlinks');
      const navItems=[...nav.querySelectorAll('a[href^="#"]')];
      const indicator=nav.querySelector('.nav-indicator');
      function setActiveNav(link){
        if(!link||!indicator)return;
        navItems.forEach(item=>item.classList.toggle('active',item===link));
        indicator.style.width=link.offsetWidth+'px';
        indicator.style.transform=`translateX(${link.offsetLeft}px)`;
      }
      navItems.forEach(link=>link.addEventListener('click',()=>{
        setActiveNav(link);
        nav.classList.remove('open');
      }));
      function syncNavIndicator(){
        const active=nav.querySelector('a.active')||navItems[0];
        setActiveNav(active);
      }
      window.addEventListener('resize',syncNavIndicator,{passive:true});
      if('IntersectionObserver' in window){
        const sectionObserver=new IntersectionObserver(entries=>{
          const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
          if(visible){const match=navItems.find(link=>link.getAttribute('href')==='#'+visible.target.id);if(match)setActiveNav(match);}
        },{rootMargin:'-22% 0px -58% 0px',threshold:[0,.15,.3,.5]});
        document.querySelectorAll('main section[id]').forEach(section=>sectionObserver.observe(section));
      }
      requestAnimationFrame(syncNavIndicator);
      
      
      (()=>{
       const book=document.getElementById('serviceBook');
       if(!book)return;
       const cards=[...document.querySelectorAll('.gallery-card[data-service]')];
       const title=document.getElementById('bookTitle'),intro=document.getElementById('bookIntro'),sectionTitle=document.getElementById('bookSectionTitle'),gallery=document.getElementById('bookGallery'),count=document.getElementById('bookCount'),shell=book.querySelector('.service-book-shell');
       const data={
       creative:{title:'Creative Design & Visuals',intro:'Visual ideas shaped into distinctive identities, campaign artwork and brand communication.',items:[['Brand Identity','Logo systems, visual language and brand guidelines.'],['Campaign Artwork','Creative concepts for digital and print campaigns.'],['Social Media Design','Consistent graphics that make every post feel on-brand.'],['Marketing Collateral','Brochures, flyers and promotional design materials.'],['Packaging & Labels','Thoughtful packaging visuals and product presentation.'],['Presentation Design','Clear, polished layouts for business communication.']]},
       production:{title:'Print & Production',intro:'From approved artwork to carefully produced materials, with attention to finish and consistency.',items:[['Large Format Print','High-impact graphics for walls, windows and displays.'],['Corporate Print','Business stationery and branded office materials.'],['Promotional Materials','Printed items created to support campaigns and events.'],['Packaging Production','Print-ready packaging and branded product materials.'],['Finishing Details','Cutting, mounting and finishing for a clean result.'],['Quality Checking','Careful review of colour, alignment and final output.']]},
       indoor:{title:'Indoor Branding',intro:'Branded interiors that make spaces more memorable, welcoming and easy to navigate.',items:[['Wall Branding','Custom wall graphics that bring brand stories to life.'],['Reception Branding','A polished first impression for visitors and clients.'],['Office Graphics','Branded visual details for workspaces and meeting areas.'],['Glass Graphics','Privacy films, decals and creative glass applications.'],['Wayfinding','Clear signs that help people move through a space.'],['Interior Displays','Branded display elements for indoor environments.']]},
       outdoor:{title:'Outdoor Branding',intro:'Outdoor brand visibility designed to communicate clearly and stand up to the environment.',items:[['Outdoor Signage','Visible, readable signs for business locations.'],['Building Branding','Large-scale graphics for exterior brand presence.'],['Shopfront Graphics','Window and facade branding for retail spaces.'],['Promotional Displays','Outdoor campaign visuals and display solutions.'],['Directional Signs','Practical signs that guide customers and visitors.'],['Event Branding','Outdoor visual setups for public activations.']]},
       signage:{title:'Signage & Displays',intro:'Purpose-built signs and display solutions that make information and brands stand out.',items:[['3D Letter Signs','Dimensional lettering for a distinctive brand presence.'],['Acrylic Signs','Clean, modern signs with a refined finish.'],['Lightbox Displays','Illuminated signage for strong visibility.'],['Reception Signs','Branded signs for lobbies and customer areas.'],['Display Stands','Custom stands for products, promotions and events.'],['Directional Displays','Functional signage that improves navigation.']]},
       installation:{title:'Project Installation',intro:'Coordinated on-site execution that brings the approved design and production together.',items:[['Site Measurement','Checking dimensions and conditions before installation.'],['Surface Preparation','Preparing the location for a clean application.'],['Sign Installation','Careful fitting and placement of signage.'],['Wall Graphics','Accurate application of large-format wall visuals.'],['Finishing & Alignment','Final adjustments for a neat, consistent result.'],['Handover Check','Reviewing the completed work before handover.']]}
       };
       const palettes=[['#0d3454','#286b8e'],['#8e3c20','#f18a48'],['#164f70','#68a9c8'],['#15564b','#75a994'],['#42336f','#927cc1'],['#684c25','#c49a55']];
       let lastFocus=null;
       function openBook(key){const item=data[key];if(!item)return;lastFocus=document.activeElement;title.textContent=item.title;intro.textContent=item.intro;sectionTitle.textContent=item.title;count.textContent='01 — '+String(item.items.length).padStart(2,'0');gallery.innerHTML='';item.items.forEach((entry,i)=>{const card=document.createElement('article');card.className='book-photo';card.style.setProperty('--delay',(i*65)+'ms');const colors=palettes[i%palettes.length];card.innerHTML='<div class="book-photo-art" style="--tone1:'+colors[0]+';--tone2:'+colors[1]+'"><span>PROJECT VIEW / '+String(i+1).padStart(2,'0')+'</span></div><div class="book-photo-copy"><b></b><p></p></div>';card.querySelector('b').textContent=entry[0];card.querySelector('p').textContent=entry[1];gallery.appendChild(card)});book.classList.add('is-open');book.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(()=>shell.focus({preventScroll:true}),80)}
       function closeBook(){book.classList.remove('is-open');book.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFocus&&lastFocus.focus)lastFocus.focus()}
       cards.forEach(card=>{card.addEventListener('click',()=>openBook(card.dataset.service));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openBook(card.dataset.service)}})});
       book.querySelectorAll('[data-book-close]').forEach(el=>el.addEventListener('click',closeBook));
       document.addEventListener('keydown',e=>{if(e.key==='Escape'&&book.classList.contains('is-open'))closeBook()});
      })();
      
      // Hide the branded loader after the page has completed loading.
      (function(){
        const loader=document.getElementById('siteLoader');
        if(!loader)return;
        const hide=()=>{setTimeout(()=>loader.classList.add('is-hidden'),450);};
        if(document.readyState==='complete')hide();
        else window.addEventListener('load',hide,{once:true});
        // Safety fallback for slow third-party assets.
        setTimeout(()=>loader.classList.add('is-hidden'),5000);
      })();
    };
    run();
    return () => {};
  }, []);
  return (
    <>

<div className="site-loader" id="siteLoader" role="status" aria-label="Loading Innovation Media website">
  <div className="loader-content">
    <img className="loader-logo" src="/innovation-media-logo-white.webp" alt="Innovation Media" />
    <span className="loader-track"><i></i></span>
    <span className="loader-caption">CREATIVE IDEAS. REAL-WORLD IMPACT.</span>
  </div>
</div>

<header><div className="wrap nav">
<a className="brand" href="#home"><img className="official-logo logo-dark" src="/innovation-media-logo-color.webp" alt="Innovation Media logo" /></a>
<nav className="navlinks" id="navlinks"><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#clients">Clients</a><a href="#gallery">Gallery</a><a href="#process">Our Process</a><a href="#contact">Contact</a><span className="nav-indicator" aria-hidden="true"></span></nav>
<a className="nav-cta" href="#contact">Let's Talk&nbsp; ↗</a><button className="menu" aria-label="Toggle menu" onclick="document.getElementById('navlinks').classList.toggle('open')">☰</button>
</div></header>
<main>
<section className="hero" id="home">
<video className="hero-bg-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
  <source src="https://pikaso.cdnpk.net/private/production/6537172513/ksELxmv16B-h264-720p.mp4?token=exp=1799107200~hmac=f71835a4f250102097ae3228bd99abb36fce4bd977f59f61576bb2b36945492d" type="video/mp4" />
</video>
<div className="hero-video-tint" aria-hidden="true"></div><div className="wrap hero-grid">
<div><div className="eyebrow">Creative ideas. Real-world impact.</div><h1>We turn ideas into <em>impactful</em> experiences.</h1><p>From creative design and production to complete branding and installation, Innovation Media helps bring your brand to life.</p><div className="hero-actions"><a className="btn" href="#services">Explore Our Services&nbsp; →</a><a className="btn-outline" href="#about">Discover Innovation Media</a></div></div>
<div className="visual" aria-label="Abstract creative brand illustration"><div className="orb"></div><div className="visual-card"><small>INNOVATION MEDIA</small><h3>Ideas made<br />visible.</h3><p>Design · Production · Branding · Installation</p><div className="visual-bars"><i></i><i></i><i></i></div></div></div>
</div></section>
<div className="trust"><div className="wrap trust-row"><span className="trust-label">What we bring together</span><span className="trust-item">CREATIVE DESIGN</span><span className="trust-item">QUALITY PRODUCTION</span><span className="trust-item">BRAND EXPERIENCE</span><span className="trust-item">ON-SITE INSTALLATION</span></div></div>
<section id="about"><div className="wrap about-grid"><div className={`about-art ${aboutImage ? "has-image" : ""}`}>{aboutImage ? <img className="about-banner-image" src={aboutImage} alt="Innovation Media about section banner" /> : <><div className="big">IN<span>+</span><br />NOVATE</div><div className="art-caption">Think. Create. Deliver.</div></>}</div><div className="about-copy"><div className="kicker">About Innovation Media</div><h3>Creative thinking meets practical execution.</h3><p>Innovation Media is a creative media and brand solutions company focused on connecting ideas with execution. We bring design, production, branding and installation together to help businesses communicate clearly and create memorable brand experiences.</p><p>We believe good work starts with understanding the goal, continues through thoughtful design and careful production, and finishes with dependable delivery.</p><div className="ticks"><div className="tick">Creative-first approach</div><div className="tick">Attention to detail</div><div className="tick">End-to-end execution</div><div className="tick">Client-focused service</div></div></div></div></section>
<section className="services" id="services"><div className="wrap"><div className="section-head"><div className="kicker">What we do</div><h2>Complete solutions, from concept to completion.</h2><p>One creative partner for the key stages of building and presenting your brand.</p></div><div className="service-grid">
<article className="service"><div className="service-icon">✳</div><h3>Creative Design</h3><p>Visual concepts and design solutions that communicate your message and give your brand a clear identity.</p></article>
<article className="service"><div className="service-icon">▧</div><h3>Production</h3><p>Turning approved creative concepts into finished materials with care, consistency and attention to detail.</p></article>
<article className="service"><div className="service-icon">◈</div><h3>Branding</h3><p>Building cohesive brand experiences across visual touchpoints, spaces and customer interactions.</p></article>
<article className="service"><div className="service-icon">⌖</div><h3>Installation</h3><p>Bringing the final work into the real world through organized, on-site installation and execution.</p></article>
</div></div></section>

<section className="clients" id="clients"><div className="wrap">
<div className="section-head"><div className="kicker">Trusted relationships</div><h2>Valuable Clients</h2><p>We value every partnership and the trust our clients place in our team. Here are spaces reserved for our client brands.</p></div>
<div className="client-marquee" aria-label="Valuable client logos scrolling horizontally"><div className="client-track"><div className="client-group"><div className="client-logo">CLIENT LOGO 01<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 02<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 03<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 04<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 05<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 06<span>YOUR BRAND HERE</span></div></div><div className="client-group" aria-hidden="true"><div className="client-logo">CLIENT LOGO 01<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 02<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 03<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 04<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 05<span>YOUR BRAND HERE</span></div>
<div className="client-logo">CLIENT LOGO 06<span>YOUR BRAND HERE</span></div></div></div></div></div></section>
<section className="gallery" id="gallery"><div className="wrap">
<div className="section-head"><div className="kicker">Selected work</div><h2>Our Services Gallery</h2><p>A look at the types of creative, production and branding work we deliver. Replace these sample panels with photographs of your completed projects.</p></div>
<div className="gallery-grid">
<article className="gallery-card" data-service="creative" role="button" tabIndex="0" aria-label="Open Creative Design gallery"><div className="gallery-art"><b>Creative<br />Design</b></div><div className="gallery-info"><h3>Creative Design & Visuals</h3><p>Brand visuals, graphic design and campaign artwork.</p><span className="gallery-tag">Design</span></div></article>
<article className="gallery-card" data-service="production" role="button" tabIndex="0" aria-label="Open Print and Production gallery"><div className="gallery-art orange"><b>Print &<br />Production</b></div><div className="gallery-info"><h3>Print & Production</h3><p>High-quality printed materials and production output.</p><span className="gallery-tag">Production</span></div></article>
<article className="gallery-card" data-service="indoor" role="button" tabIndex="0" aria-label="Open Indoor Branding gallery"><div className="gallery-art blue"><b>Indoor<br />Branding</b></div><div className="gallery-info"><h3>Indoor Branding</h3><p>Interior graphics, wall branding and branded spaces.</p><span className="gallery-tag">Branding</span></div></article>
<article className="gallery-card" data-service="outdoor" role="button" tabIndex="0" aria-label="Open Outdoor Branding gallery"><div className="gallery-art green"><b>Outdoor<br />Branding</b></div><div className="gallery-info"><h3>Outdoor Branding</h3><p>Outdoor visibility, signage and promotional displays.</p><span className="gallery-tag">Branding</span></div></article>
<article className="gallery-card" data-service="signage" role="button" tabIndex="0" aria-label="Open Signage and Displays gallery"><div className="gallery-art purple"><b>Signage &<br />Displays</b></div><div className="gallery-info"><h3>Signage & Displays</h3><p>Custom signs, display solutions and visual installations.</p><span className="gallery-tag">Signage</span></div></article>
<article className="gallery-card" data-service="installation" role="button" tabIndex="0" aria-label="Open Project Installation gallery"><div className="gallery-art gold"><b>Project<br />Installation</b></div><div className="gallery-info"><h3>Project Installation</h3><p>On-site setup, finishing and project execution.</p><span className="gallery-tag">Installation</span></div></article>
</div></div></section>


<div className="service-book" id="serviceBook" aria-hidden="true">
  <div className="service-book-backdrop" data-book-close></div>
  <section className="service-book-shell" role="dialog" aria-modal="true" aria-labelledby="bookTitle" tabIndex="-1">
    <button className="book-close" type="button" aria-label="Close gallery" data-book-close>×</button>
    <div className="book-cover" id="bookCover"><span className="book-kicker">INNOVATION MEDIA · SELECTED WORK</span><h2 id="bookTitle">Creative Design &amp; Visuals</h2><p id="bookIntro">A closer look at our creative work.</p><span className="book-cover-mark">IM / PORTFOLIO</span></div>
    <div className="book-content"><div className="book-content-head"><div><span className="book-kicker">PROJECT SHOWCASE</span><h3 id="bookSectionTitle">Creative Design &amp; Visuals</h3></div><span className="book-count" id="bookCount">01 — 06</span></div><div className="book-gallery" id="bookGallery"></div><div className="book-navigation"><span className="book-hint">A selection of work and capabilities</span><button type="button" className="book-done" data-book-close>Close showcase <span>↗</span></button></div></div>
  </section>
</div>

<section id="process"><div className="wrap"><div className="section-head"><div className="kicker">How we work</div><h2>A clear process. A better result.</h2><p>We keep every project focused, collaborative and moving forward.</p></div><div className="process-grid">
<div className="step"><b>01 / DISCOVER</b><h3>Understand</h3><p>We listen, ask the right questions and define the project goal.</p></div>
<div className="step"><b>02 / CREATE</b><h3>Design</h3><p>We shape the idea into a clear creative direction and solution.</p></div>
<div className="step"><b>03 / PRODUCE</b><h3>Make</h3><p>We move from approved design to production with care.</p></div>
<div className="step"><b>04 / DELIVER</b><h3>Install & deliver</h3><p>We complete the work and bring the final experience to life.</p></div>
</div></div></section>
<section className="cta" id="contact"><div className="wrap"><div className="cta-panel"><div><h2>Have a project in mind?</h2><p>Let's discuss how Innovation Media can help bring your next idea to life.</p></div><a className="btn" href="mailto:hello@innovationmedia.com">Start a Conversation&nbsp; ↗</a></div></div></section>
</main>
<footer id="contact" className="site-footer">
  <div className="wrap footer-main">
    <div className="footer-grid">
      <div className="footer-brand-block">
        <a className="footer-logo-link" href="#home" aria-label="Innovation Media home"><img className="footer-logo" src="/innovation-media-logo-white.webp" alt="Innovation Media" /></a>
        <p className="footer-tagline">Design • Production • Branding • Installation<br />Creative solutions that bring brands to life.</p>
      </div>
      <div className="footer-contact-column">
        <h4 className="footer-contact-heading">Contact us</h4>
        <div className="footer-contact-list">
          <a className="footer-contact-item" href="mailto:innovationmedia20@gmail.com"><span className="footer-contact-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span><span><small>Email us</small><strong>innovationmedia20@gmail.com</strong></span></a>
          <a className="footer-contact-item" href="tel:+8801926007980"><span className="footer-contact-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.65-3.08 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.07 3.7 2 2 0 0 1 3.06 1.5h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L7.04 9.4a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 21 16.5Z"/></svg></span><span><small>Call us</small><strong>+880 1926-007980</strong></span></a>
          <div className="footer-contact-item"><span className="footer-contact-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span><small>Visit our office</small><a className="footer-map-link" data-map-link aria-disabled="true" title="Google Maps location link will be added later"><strong>Henoluxe Tower (Ground Floor), Purana Paltan, Dhaka-1000, Bangladesh</strong><span className="map-link-hint">Google Maps location link can be added later ↗</span></a></span></div>
        </div>
      </div>
    </div>
  </div>
  <div className="footer-social-band"><div className="wrap footer-social-inner"><div className="social-copy"><span className="social-kicker">STAY CONNECTED</span><h4>Follow Innovation Media</h4><p>Let’s connect and create something impactful together.</p></div><div className="social-list" aria-label="Social media links">
    <a className="social-link" href="#" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z"/></svg></a>
    <a className="social-link" href="#" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm5 2.3a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.8-3.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z"/></svg></a>
    <a className="social-link" href="#" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24"><path d="M5.2 3.3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9h3.8v12H3.3zm6.1 0H13v1.6h.1A4.1 4.1 0 0 1 16.8 8c4 0 4.7 2.6 4.7 6v7h-3.8v-6.2c0-1.5 0-3.4-2.1-3.4s-2.5 1.6-2.5 3.3V21H9.4z"/></svg></a>
    <a className="social-link" href="#" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.7V8.3l6.3 3.7z"/></svg></a>
    <a className="social-link" href="#" aria-label="X" title="X"><svg viewBox="0 0 24 24"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.8zm-1.1 17.8h1.7L7.3 4.1H5.5z"/></svg></a>
    <a className="social-link" href="#" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24"><path d="M19.6 7.2a6.5 6.5 0 0 1-4.1-1.5v8.1a6.1 6.1 0 1 1-5.3-6.1v3.1a3.1 3.1 0 1 0 2.2 3V2h3.1a6.5 6.5 0 0 0 4.1 5.2z"/></svg></a>
    <a className="social-link" href="#" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4A9.8 9.8 0 1 1 12 21Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.7l.5-.6.2-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a11 11 0 0 0 4.3 3.8c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.7.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.2-.3-.5-.4Z"/></svg></a>
    <a className="social-link" href="#" aria-label="Pinterest" title="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.3-2 3.3-4.9 0-2.5-1.8-4.2-4.3-4.2-2.9 0-4.6 2.2-4.6 4.5 0 .9.3 1.8.8 2.3.2.2.2.3.1.6l-.3 1c-.1.3-.3.4-.6.3-1.3-.6-2-2.2-2-4 0-3.2 2.7-7 7.8-7 4.2 0 7.4 3 7.4 7 0 4.2-2.7 7.6-6.4 7.6-1.3 0-2.5-.7-2.9-1.5l-.8 3a10 10 0 1 0-4-19.4Z"/></svg></a>
  </div></div></div>
  <div className="footer-credit-band"><div className="wrap footer-credit-inner"><span>© <span id="year"></span> Innovation Media. All rights reserved.</span><span className="credit">Designed &amp; Developed by <a href="https://bio.site/ashikalasad" target="_blank" rel="noopener noreferrer">Ashik Al Asad <span aria-hidden="true">↗</span></a></span></div></div>
</footer>





    </>
  );
}
