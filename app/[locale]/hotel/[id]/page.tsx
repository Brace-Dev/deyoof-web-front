import Breadcrumb from "@/components/breadcrumb";
import HotelComponent from "@/components/hotel";

export default function Hotel() {
  return (
    <div className="py-6 space-y-6 container mx-auto">
      <Breadcrumb
        title="index.search_results"
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.search_results",
          },
        ]}
      />
      <div>
        <HotelComponent />
      </div>
    </div>
  );
}
