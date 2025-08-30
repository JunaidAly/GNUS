import React, { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import DualProposition from './components/DualProposition';
import NetworkPerformance from './components/NetworkPerformance';
import HowItWorks from './components/HowItWorks';
import ClientsPartners from './components/ClientsPartners';
import Ecosystem from './components/Ecosystem';
import LeadershipTeam from './components/LeadershipTeam';
import WhatsNew from './components/WhatsNew';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PageBackground from './components/PageBackground';
import { ACCENTS } from './components/accents';

function App() {
  const [accent, setAccent] = useState(ACCENTS.business);

  return (
    <>
      <PageBackground />
      <Nav accent={accent} setAccent={setAccent} />
      <Hero accent={accent} />
      <DualProposition />
      <NetworkPerformance accent={accent} />
      <HowItWorks accent={accent} />
      <ClientsPartners accent={accent} />
      <Ecosystem accent={accent} />
      <LeadershipTeam accent={accent} />
      <WhatsNew accent={accent} />
      <CTA accent={accent} />
      <Footer accent={accent} />
    </>
  )
}

export default App