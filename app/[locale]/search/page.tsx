import Breadcrumb from "@/components/breadcrumb";
import MobileApps from "@/components/mobile-apps";
import SearchResults from "@/components/search-results";

export default function Search() {
  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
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
        <SearchResults />
      </div>
      <MobileApps />
    </div>
  );
}
