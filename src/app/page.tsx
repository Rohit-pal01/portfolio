"use client";

import React from "react";
import Preloader from "@/components/Preloader";
import BackgroundParticles from "@/components/BackgroundParticles";
import CustomCursor from "@/components/CustomCursor";
import HeaderNav from "@/components/HeaderNav";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import AboutCards from "@/components/AboutCards";
import ProjectsTable from "@/components/ProjectsTable";
import SkillsSection from "@/components/SkillsSection";
import TimelineSection from "@/components/TimelineSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-text selection:bg-accent selection:text-white relative transition-colors duration-200">
      {/* Editorial Preloader Loading Screen */}
      <Preloader />

      {/* Ambient Dynamic Background Particles & Spotlight */}
      <BackgroundParticles />

      {/* Interactive Morphing Cursor */}
      <CustomCursor />

      {/* Sticky Full-width Navigation */}
      <HeaderNav />

      {/* Hero Section with Large 3D Interactive Tech Globe */}
      <Hero />

      {/* Personal About & Academic Background Section */}
      <AboutSection />

      {/* Engineering Methodology: Architectural Principles (01-04 Cards) */}
      <AboutCards />

      {/* Projects Index Table */}
      <ProjectsTable />

      {/* Categorized Technical Inventory */}
      <SkillsSection />

      {/* Experience & Education Record */}
      <TimelineSection />

      {/* Campus Leadership & Activities */}
      <ActivitiesSection />

      {/* Contact & Transmission Form */}
      <ContactSection />
    </main>
  );
}
