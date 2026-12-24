import About from "@/components/About";
import Book from "@/components/Book";
import Education from "@/components/Education";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Studio from "@/components/Studio";
import Team from "@/components/Team";
import Tools from "@/components/Tools";
import Words from "@/components/Words";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Team />
        <Education />
        <Studio />
        <Tools />
        <Words />
        <Book />
      </main>
      <SiteFooter />
    </>
  );
}
