import Testimonials from "@/components/home/testimonials";
import { Categories } from "@/components/home/categories";
import { FeaturedListings } from "@/components/home/featured-listings";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { SellCta } from "@/components/home/sell-cta";
import { WhyChoose } from "@/components/home/why-choose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedListings />
      <HowItWorks />
      <Categories />
      <WhyChoose />
      <SellCta />
      <Testimonials />
    </>
  );
}
