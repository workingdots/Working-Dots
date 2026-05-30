import { createFileRoute } from "@tanstack/react-router";
import { ParticleBackground } from "@/components/wd/ParticleBackground";
import { Navbar } from "@/components/wd/Navbar";
import { Hero } from "@/components/wd/Hero";
import { About } from "@/components/wd/About";
import { Services } from "@/components/wd/Services";
import { WhyUs } from "@/components/wd/WhyUs";
import { Portfolio } from "@/components/wd/Portfolio";
import { Testimonials } from "@/components/wd/Testimonials";
import { Process } from "@/components/wd/Process";
import { Contact } from "@/components/wd/Contact";
import { Footer } from "@/components/wd/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WORKING DOTS — Creative Tech Studio" },
      {
        name: "description",
        content:
          "WORKING DOTS is a creative tech studio engineering cinematic websites, branding, AI automation, and digital products for ambitious brands.",
      },
      { property: "og:title", content: "WORKING DOTS — Creative Tech Studio" },
      {
        property: "og:description",
        content:
          "Cinematic websites, branding, AI automation, and digital products for ambitious brands.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground bg-mesh">
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Portfolio />
        <Testimonials />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
