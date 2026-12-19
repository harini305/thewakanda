'use client';
import { Header, Footer, WhatsApp } from './Chrome';
import Hero from './Hero';
import Haven from './Haven';
import Stay from './Stay';
import Dine from './Dine';
import Days from './Days';
import Celebrate from './Celebrate';
import Visit from './Visit';
import Motion from './Motion';

export default function Site() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Haven />
        <Stay />
        <Dine />
        <Days />
        <Celebrate />
        <Visit />
      </main>
      <Footer />
      <WhatsApp />
      <Motion />
    </>
  );
}
