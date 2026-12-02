import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Ticker, Snapshot, Problem } from "@/components/landing/sections-top";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features, Safety, Architecture } from "@/components/landing/sections-mid";
import { Impact, Roadmap, Team, CTA, Footer } from "@/components/landing/sections-bottom";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Snapshot />
        <Problem />
        <HowItWorks />
        <Features />
        <Safety />
        <Architecture />
        <Impact />
        <Roadmap />
        <Team />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
