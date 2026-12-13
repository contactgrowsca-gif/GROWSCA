import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { IndustryCards } from '../components/IndustryCards';
import { Services } from '../components/Services';
import { Process } from '../components/Process';
import { WhyGrowsca } from '../components/WhyGrowsca';
import { GrowthAssessment } from '../components/GrowthAssessment';
import { About } from '../components/About';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { FinalCTA } from '../components/FinalCTA';

export const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  return (
    <main>
      <Hero />
      <IndustryCards onSelectCategory={setSelectedCategory} />
      <Services />
      <Process />
      <WhyGrowsca />
      <GrowthAssessment />
      <About />
      <FAQ />
      <Contact preselectedCategory={selectedCategory} />
      <FinalCTA />
    </main>
  );
};
