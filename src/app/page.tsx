import { TitleBlockNav } from "@/components/pad/title-block-nav";
import { Crosshair } from "@/components/pad/crosshair";
import { HeroSheet } from "@/components/sheets/hero-sheet";
import { ProfileSheet } from "@/components/sheets/profile-sheet";
import { ExperienceSheet } from "@/components/sheets/experience-sheet";
import { AppendixSheet, ProblemsSheet } from "@/components/sheets/problems-sheet";
import { ResultsSheet } from "@/components/sheets/results-sheet";
import { MaterialsSheet } from "@/components/sheets/materials-sheet";
import { ContactSheet } from "@/components/sheets/contact-sheet";

export default function Home() {
  return (
    <>
      <TitleBlockNav />
      <main id="main" tabIndex={-1}>
        <HeroSheet />
        <ProfileSheet />
        <ExperienceSheet />
        <ProblemsSheet />
        <AppendixSheet />
        <ResultsSheet />
        <MaterialsSheet />
        <ContactSheet />
      </main>
      <Crosshair />
    </>
  );
}
