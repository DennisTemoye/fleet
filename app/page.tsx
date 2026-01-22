import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Transportation } from "./components/Transportation";
import { Services } from "./components/Services";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { CallToAction } from "./components/CallToAction";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Stats />
      <Transportation />
      <Services />
      <Testimonials />
      <FAQ />
      <CallToAction />
    </main>
  );
}
