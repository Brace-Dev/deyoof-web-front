// import CustomizedCarousel from "@/components/customized-carousel";
import Banner from "@/components/home/banner";
import FamousAirlines from "@/components/home/famous-airlines";
import Hero from "@/components/home/hero";
import MobileApps from "@/components/home/mobile-apps";
import Partners from "@/components/home/partners";
import Sponsers from "@/components/home/sponsers";

export default function Home() {
  return (
    <>
      <Hero />
      <Sponsers />
      {/* <CustomizedCarousel /> */}
      <Banner />
      <FamousAirlines />
      <Partners />
      <MobileApps />
    </>
  );
}
