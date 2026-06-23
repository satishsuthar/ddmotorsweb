import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStrip from "@/components/BrandStrip";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Showcase from "@/components/Showcase";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function App() {
  return (
    <SmoothScroll>
      <div className="App grain relative min-h-screen bg-ink text-white">
        <Navbar />
        <ScrollProgress />
        <main>
          <Hero />
          <BrandStrip />
          <Stats />
          <Services />
          <Process />
          <Showcase />
          <WhyUs />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <Toaster position="top-center" theme="dark" richColors />
      </div>
    </SmoothScroll>
  );
}

export default App;
