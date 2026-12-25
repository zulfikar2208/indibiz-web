import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats, { formatStat } from './components/Stats.jsx';
import Partners from './components/Partners.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.word > span', { yPercent: 110, duration: 1, stagger: 0.07, ease: 'power4.out' });
      gsap.from('.hero__foot, .net', { y: 40, autoAlpha: 0, duration: 0.9, delay: 0.5, stagger: 0.15, ease: 'power3.out' });

      // Panel hero membesar saat halaman di-scroll
      gsap.fromTo('.net', { scale: 0.94 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.net', start: 'top 90%', end: 'top 20%', scrub: true } });

      gsap.set('.reveal', { y: 48, autoAlpha: 0 });
      ScrollTrigger.batch('.reveal', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', overwrite: true }),
      });

      gsap.utils.toArray('.count').forEach((el) => {
        const { value, decimals } = el.dataset;
        const state = { n: 0 };
        el.textContent = formatStat(0, +decimals);
        gsap.to(state, {
          n: +value,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => { el.textContent = formatStat(state.n, +decimals); },
        });
      });

      // Garis proses terisi mengikuti scroll: horizontal di desktop, vertikal di mobile
      const axis = window.matchMedia('(min-width: 901px)').matches ? 'scaleX' : 'scaleY';
      gsap.fromTo('.timeline__line span', { [axis]: 0 }, { [axis]: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 55%', scrub: 0.5 } });
      gsap.utils.toArray('.step').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: '.timeline',
          start: () => (axis === 'scaleX' ? `top+=${i * 60} 70%` : `top+=${el.offsetTop} 70%`),
          onEnter: () => el.classList.add('is-on'),
          onLeaveBack: () => el.classList.remove('is-on'),
        });
      });
      return () => gsap.utils.toArray('.step').forEach((el) => el.classList.remove('is-on'));
    });
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.utils.toArray('.step').forEach((el) => el.classList.add('is-on'));
      gsap.set('.timeline__line span', { scale: 1 });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <a className="skip" href="#main">Lompat ke konten</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <Partners />
        <Services />
        <Process />
        <Testimonials />
        <Faq />
      </main>
      <Contact />
    </div>
  );
}
