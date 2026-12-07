import { Hero } from "./components";
import FAQ from "./components/FAQ";
import HowItWorks from "./components/HowItWorks";
import VehicleBrands from "./components/VehicleBrands";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <VehicleBrands />
      <HowItWorks />
      <FAQ />
    </main>
  );
}
