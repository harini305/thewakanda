'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Reveals for headings and text, and the scroll hand-over through the hexagonal gateway (plan 5g):
// the hero closes into the gateway, Haven's gateway photo opens from it, the Stay photo opens from an octagon,
// Dine rises over Stay behind the curve of the bamboo dome, and the package cards rise from three depths.
// Every scrubbed entrance ends exactly when its section lands under the header, so nav clicks land on a finished layout.
export default function Motion() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('js');
    history.scrollRestoration = 'manual';
    if (!location.hash) scrollTo(0, 0);

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });

    if (reduce) { html.classList.add('no-motion'); return () => io.disconnect(); }

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const hdr = () => parseFloat(getComputedStyle(html).getPropertyValue('--hdr')) || 88;
      const park = (trigger) => ({ trigger, start: 'top bottom', end: () => `top ${hdr()}px`, scrub: .6, invalidateOnRefresh: true });

      // 1. the hero closes into the gateway as it scrolls away
      gsap.set('.gate-frame', { visibility: 'visible' });
      gsap.fromTo('.gate-frame', { scale: 4 }, { scale: .8, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: .4 } });
      gsap.to('.hero-copy, .hero-tip', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: '45% top', scrub: .4 } });

      // 2. Haven's gateway photo opens from the hexagon
      gsap.fromTo('[data-gate]',
        { clipPath: 'polygon(50% 28%, 63% 36%, 63% 64%, 50% 72%, 37% 64%, 37% 36%)' },
        { clipPath: 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%, 0% 100%, 0% 0%)', ease: 'power1.inOut', scrollTrigger: park('#haven') });
      gsap.fromTo('.haven-side', { y: (i) => 90 + i * 60 }, { y: 0, ease: 'power2.out', scrollTrigger: park('#haven') });

      // 3. the Stay photo opens from an octagon
      gsap.fromTo('.stay-photo',
        { clipPath: 'polygon(40% 26%, 60% 26%, 72% 38%, 72% 62%, 60% 74%, 40% 74%, 28% 62%, 28% 38%)' },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%, 0% 100%, 0% 0%)', ease: 'power1.inOut', scrollTrigger: park('#stay') });
      gsap.fromTo('.plan', { rotate: -45, opacity: .3 }, { rotate: 0, opacity: 1, ease: 'power2.out', scrollTrigger: park('#stay') });

      // 4. Dine rises over Stay behind the curve of the bamboo dome, which flattens as it lands
      // (it swells only while both sections share the screen, so it never covers Stay once Stay has landed)
      gsap.timeline({ scrollTrigger: park('#dine') })
        .fromTo('.dome', { scaleY: 0 }, { scaleY: 1, ease: 'power2.out', duration: .35 })
        .to('.dome', { scaleY: 0, ease: 'power1.in', duration: .65 });
      gsap.fromTo('.book', { y: 80, rotateX: 10 }, { y: 0, rotateX: 0, ease: 'power2.out', scrollTrigger: park('#dine') });

      // 5. Days arrives calm (timetable). Celebrate: the cards rise from three depths
      gsap.fromTo('.rail .flip', { y: (i) => [70, 150, 110, 190][i % 4] }, { y: 0, ease: 'power2.out', scrollTrigger: park('#celebrate') });

      const re = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(re);
      addEventListener('load', re);
      return () => removeEventListener('load', re);
    });
    return () => { io.disconnect(); mm.revert(); };
  }, []);
  return null;
}
