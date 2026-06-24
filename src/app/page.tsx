import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import LocationsPreview from "@/components/LocationsPreview";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default async function HomePage() {
  // Fetch plans from database
  const plans = await db.plan.findMany({
    orderBy: { price: "asc" }
  });

  // Fetch top gym locations
  const locations = await db.gymLocation.findMany({
    take: 3,
    orderBy: { rating: "desc" }
  });

  return (
    <div className="landing-page">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing plans={plans} />
        <LocationsPreview locations={locations} />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
