/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CaseStudies } from './components/CaseStudies';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HighlightsStrip } from './components/HighlightsStrip';
import { Navbar } from './components/Navbar';
import { SkillsAndCapabilities } from './components/SkillsAndCapabilities';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body">
      <Navbar />

      <main id="top" className="flex-1">
        <Hero onOpenCv={() => setCvModalOpen(true)} />
        <HighlightsStrip />
        <CaseStudies />
        <SkillsAndCapabilities />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
