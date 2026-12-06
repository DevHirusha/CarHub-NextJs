import { Hero } from "./components";
import FAQ from "./components/FAQ";
import VehicleBrands from "./components/VehicleBrands";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <VehicleBrands />
      <FAQ />
    </main>
  );
}
