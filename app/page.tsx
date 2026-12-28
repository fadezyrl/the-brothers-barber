import About from "@/components/About";
import Awards from "@/components/Awards";
import Book from "@/components/Book";
import Education from "@/components/Education";
import Hero from "@/components/Hero";
import ScrollReveal from "@/components/ScrollReveal";
import Services from "@/components/Services";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Studio from "@/components/Studio";
import Team from "@/components/Team";
import Words from "@/components/Words";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Work />
        <Services />
        <Team />
        <Studio />
        <Education />
        <Awards />
        <Words />
        <Book />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
