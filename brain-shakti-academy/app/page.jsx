import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Concerns from "@/components/sections/Concerns";
import Approach from "@/components/sections/Approach";
import StudentExperiences from "@/components/sections/StudentExperiences";
import Sessions from "@/components/sections/Sessions";
import Framework5C from "@/components/sections/Framework5C";
import Ashtanga from "@/components/sections/Ashtanga";
import Founder from "@/components/sections/Founder";
import Testimonials from "@/components/sections/Testimonials";
import Webinar from "@/components/sections/Webinar";
import Journey from "@/components/sections/Journey";
import Faq from "@/components/sections/Faq";
import Registration from "@/components/sections/Registration";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";
import SiteBehaviour from "@/components/SiteBehaviour";

export default function Home() {
  return (
    <>
      <a className="skip" href="#register">Skip to registration</a>
      <Header />
      <main id="top">
        <Hero />
        <Concerns />
        <Approach />
        <StudentExperiences />
        <Sessions />
        <Framework5C />
        <Ashtanga />
        <Founder />
        <Testimonials />
        <Webinar />
        <Journey />
        <Faq />
        <Registration />
      </main>
      <Footer />
      <WhatsAppButton />
      <SiteBehaviour />
    </>
  );
}
