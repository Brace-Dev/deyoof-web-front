// import CustomizedCarousel from "@/components/customized-carousel";
import Banner from "@/components/home/banner";
import ExclusiveOffers from "@/components/home/exclusive-offers";
import FamousAirlines from "@/components/home/famous-airlines";
import FamousDestinations from "@/components/home/famous-destinations";
import Hero from "@/components/home/hero";
import MobileApps from "@/components/home/mobile-apps";
import Partners from "@/components/home/partners";
import Sponsers from "@/components/home/sponsers";
import Testimonials from "@/components/home/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Sponsers />
      <FamousDestinations />
      <Banner />
      <ExclusiveOffers />
      <FamousAirlines />
      <Partners />
      <Testimonials />
      <MobileApps />
    </>
  );
}
