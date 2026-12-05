import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { MetaAds } from "@/components/MetaAds";
import { AiResearch } from "@/components/AiResearch";
import { YouTubeSeo } from "@/components/YouTubeSeo";
import { PhoneShowcase } from "@/components/PhoneShowcase";
import { Process } from "@/components/Process";
import { Reporting } from "@/components/Reporting";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Services />
        <MetaAds />
        <AiResearch />
        <YouTubeSeo />
        <PhoneShowcase />
        <Process />
        <Reporting />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
