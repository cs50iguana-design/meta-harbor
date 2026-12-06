import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { AdsPhone } from "@/components/AdsPhone";
import { EditPhone } from "@/components/EditPhone";
import { Workflow } from "@/components/Workflow";
import { Why } from "@/components/Why";
import { Reporting } from "@/components/Reporting";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <section className="sec" id="work">
          <div className="wrap">
            <AdsPhone />
            <div aria-hidden="true" style={{ height: 64 }} />
            <EditPhone />
          </div>
        </section>
        <Workflow />
        <Why />
        <Reporting />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
