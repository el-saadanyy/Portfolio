import React from 'react';
import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { FeaturedProjects } from './components/FeaturedProjects';
import { EngineeringExpertise } from './components/EngineeringExpertise';
import { BehindTheDeveloper } from './components/BehindTheDeveloper';
import { EducationCredentials } from './components/EducationCredentials';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <FeaturedProjects />
        <EngineeringExpertise />
        <BehindTheDeveloper />
        <EducationCredentials />
      </main>
      <ContactFooter />
    </MotionConfig>
  );
}
