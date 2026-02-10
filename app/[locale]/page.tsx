"use client";

import Banner from "@/components/home/banner";
import ExclusiveOffers from "@/components/home/exclusive-offers";
import FamousAirlines from "@/components/home/famous-airlines";
import FamousDestinations from "@/components/home/famous-destinations";
import Hero from "@/components/home/hero";
import MobileApps from "@/components/mobile-apps";
import Partners from "@/components/home/partners";
import Sponsers from "@/components/home/sponsers";
import Testimonials from "@/components/home/testimonials";
import { useMarketingContent } from "@/hooks/useMarketingContent";

export default function Home() {
  const { sponsors, banners, airlines, partners, testimonials } =
    useMarketingContent();

  return (
    <>
      <Hero />
      <Sponsers items={sponsors} />
      <FamousDestinations />
      <Banner items={banners} />
      <ExclusiveOffers />
      <FamousAirlines items={airlines} />
      <Partners items={partners} />
      <Testimonials items={testimonials} />
      <MobileApps />
    </>
  );
}
